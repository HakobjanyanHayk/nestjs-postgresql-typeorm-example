// eslint-disable-next-line check-file/folder-naming-convention
import { IsArray, IsMongoId, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { DeviceToken } from '@Schemas/_shared/device-token.object';

export class OrderAcceptedNotificationDto {
  @IsString()
  orderId!: string;

  @IsNumber()
  orderNumber: number;

  @IsArray()
  @Type(() => DeviceToken)
  deviceTokens: DeviceToken[];

  @IsMongoId()
  buyerId: string;
}
