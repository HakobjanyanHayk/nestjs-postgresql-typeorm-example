// eslint-disable-next-line check-file/folder-naming-convention
import { IsArray, IsMongoId, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { DeviceToken } from '@Schemas/_shared/device-token.object';

export class SalesNotificationDto {
  @IsString()
  orderId!: string;

  @IsNumber()
  orderPrice!: number;

  @IsArray()
  @Type(() => DeviceToken)
  deviceTokens: DeviceToken[];

  @IsMongoId()
  sellerId: string;
}
