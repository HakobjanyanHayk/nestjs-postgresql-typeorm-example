// eslint-disable-next-line check-file/folder-naming-convention
import { Injectable } from '@nestjs/common';
import admin from 'firebase-admin';
import { MulticastMessage } from 'firebase-admin/lib/messaging/messaging-api';
import { Languages } from '@Enums';
import { MultiLanguageDto } from '@Common/helpers';
import { OnEvent } from '@nestjs/event-emitter';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Product, SellerOrder } from '@Schemas';
import { MulticastMessageDto } from '@/src/modules/_shared/firebase/cloud-messaging/dto/multicast-message.dto';
import {
  SellerNotificationDescriptionPrefixes,
  SellerNotificationTitlePrefixes,
  SellerNotificationTypeEnum,
  SellerProductReviewAddons,
} from '@/src/enums/seller-notification-type.enum';
import { SellerNotificationsService } from '@/src/modules/notifications/seller-notifications/seller-notifications.service';
import { SellerOrderStatusEnum } from '@/src/enums/seller-order-status.enum';
import { SellerService } from '@/src/modules/seller/seller.service';

@Injectable()
export class CloudMessagingService {
  constructor(
    private readonly sellerNotificationsService: SellerNotificationsService,
    private readonly sellerService: SellerService,

    @InjectModel(SellerOrder.name) private sellerOrderModel: Model<SellerOrder>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async sendMulticastMessage(message: MulticastMessageDto): Promise<boolean> {
    try {
      const payload: MulticastMessage = {
        tokens: message.tokens,
        data: message.data,
        notification: message.notification,
        android: {
          priority: 'high',
        },
        apns: {
          payload: {
            aps: {
              sound: 'default',
              badge: message.badge ?? undefined,
            },
          },
        },
      };

      const { successCount, failureCount } = await admin.messaging().sendEachForMulticast(payload);
      console.log('Notifications were sent:', { successCount, failureCount });

      return true;
    } catch (error) {
      console.error('Error sending notification2:', error);

      return false;
    }
  }

  @OnEvent('product.reviewed')
  async composeProductReviewedMessage(productId: string): Promise<boolean> {
    const product = await this.productModel.findOne({
      _id: new Types.ObjectId(productId),
    });

    if (!product?.isVerified) {
      return;
    }

    const sellerInfo = await this.sellerService.getSellerNotificationInfo(
      product.sellerId.toString(),
    );
    if (!sellerInfo) {
      return;
    }

    const title: MultiLanguageDto = {
      [Languages.AM]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.reviewedProduct][Languages.AM],
      [Languages.RU]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.reviewedProduct][Languages.RU],
      [Languages.EN]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.reviewedProduct][Languages.EN],
    };

    const key = product.isVerified ? 'approved' : 'declined';
    const description: MultiLanguageDto = {
      [Languages.AM]: SellerProductReviewAddons[key][Languages.AM],
      [Languages.RU]: SellerProductReviewAddons[key][Languages.RU],
      [Languages.EN]: SellerProductReviewAddons[key][Languages.EN],
    };

    const unreadNotificationsCount = await this.sellerNotificationsService.create(
      {
        title,
        description,
        type: SellerNotificationTypeEnum.reviewedProduct,
        resourceId: product._id as unknown as Types.ObjectId,
      },
      sellerInfo._id.toString(),
    );

    const responses = await Promise.all(
      sellerInfo.deviceTokens.map((deviceToken) => {
        const message: MulticastMessageDto = {
          tokens: [deviceToken.token],
          badge: unreadNotificationsCount,
          notification: {
            title: title[deviceToken.language],
            body: description[deviceToken.language],
          },
          data: {
            type: SellerNotificationTypeEnum.reviewedProduct,
            resourceId: productId,
          },
        };

        return this.sendMulticastMessage(message);
      }),
    );

    return responses.every((r) => !!r);
  }

  @OnEvent('seller.order.created')
  async composeSalesMessage(orderId: string): Promise<boolean> {
    const order = await this.sellerOrderModel.findOne({
      _id: new Types.ObjectId(orderId),
    });

    if (!order || order.status !== SellerOrderStatusEnum.new) {
      return;
    }

    const sellerInfo = await this.sellerService.getSellerNotificationInfo(
      order.sellerId.toString(),
    );
    if (!sellerInfo) {
      return;
    }

    const title: MultiLanguageDto = {
      [Languages.AM]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.sales][Languages.AM],
      [Languages.RU]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.sales][Languages.RU],
      [Languages.EN]:
        SellerNotificationTitlePrefixes[SellerNotificationTypeEnum.sales][Languages.EN],
    };

    const description: MultiLanguageDto = {
      [Languages.AM]:
        SellerNotificationDescriptionPrefixes[SellerNotificationTypeEnum.sales][Languages.AM] +
        order.sellerPrice,
      [Languages.RU]:
        SellerNotificationDescriptionPrefixes[SellerNotificationTypeEnum.sales][Languages.RU] +
        order.sellerPrice,
      [Languages.EN]:
        SellerNotificationDescriptionPrefixes[SellerNotificationTypeEnum.sales][Languages.EN] +
        order.sellerPrice,
    };

    const unreadNotificationsCount = await this.sellerNotificationsService.create(
      {
        title,
        description,
        type: SellerNotificationTypeEnum.sales,
        resourceId: order._id as unknown as Types.ObjectId,
      },
      sellerInfo._id.toString(),
    );

    const responses = await Promise.all(
      sellerInfo.deviceTokens.map((deviceToken) => {
        const message: MulticastMessageDto = {
          tokens: [deviceToken.token],
          badge: unreadNotificationsCount,
          notification: {
            title: title[deviceToken.language],
            body: description[deviceToken.language],
          },
          data: {
            type: SellerNotificationTypeEnum.sales,
            resourceId: orderId,
          },
        };

        return this.sendMulticastMessage(message);
      }),
    );

    return responses.every((r) => !!r);
  }
}
