// eslint-disable-next-line check-file/folder-naming-convention
import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsString } from 'class-validator';
import { SellerNotificationTypeEnum } from '@/src/enums/seller-notification-type.enum';

@InputType()
export class TestMessageDto {
  @IsString()
  @Field()
  FCMToken!: string;

  @IsEnum(SellerNotificationTypeEnum)
  @Field(() => SellerNotificationTypeEnum)
  notificationType!: SellerNotificationTypeEnum;
}
