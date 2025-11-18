// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { CloudMessagingResolver } from './cloud-messaging.resolver';
import { CloudMessagingService } from './cloud-messaging.service';
import { SellerNotificationsModule } from '@/src/modules/notifications/seller-notifications/seller-notifications.module';
import { BuyerNotificationsModule } from '@/src/modules/notifications/buyer-notifications/buyer-notifications.module';
import { BuyerModule } from '@/src/modules/buyer/buyer.module';
import { SellerModule } from '@/src/modules/seller/seller.module';

@Global()
@Module({
  imports: [BuyerModule, SellerModule, SellerNotificationsModule, BuyerNotificationsModule],
  providers: [CloudMessagingResolver, CloudMessagingService],
  exports: [CloudMessagingService],
})
export class CloudMessagingModule {}
