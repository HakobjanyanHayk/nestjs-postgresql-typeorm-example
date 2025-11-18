import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class RefreshTokenPayloadDto {
  @IsString()
  @IsUUID()
  id!: string;

  @IsString()
  @IsNotEmpty()
  deviceId!: string;

  @IsString()
  @IsUUID()
  sub!: string;
}
