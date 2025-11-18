import { IsOptional, IsString, IsUUID, ValidateIf } from 'class-validator';
import { IsMobileNumber, IsPassword, IsUndefined } from '@domo/common-lib';
import { INVALID_PHONE_NUMBER } from '@/src/common/exception/regex-messages';

export class UpdateUserProfileDto {
  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsString()
  @IsOptional()
  middleName?: string | null;

  @IsString()
  @IsOptional()
  @IsMobileNumber({ message: INVALID_PHONE_NUMBER })
  phoneNumber?: string | null;

  @IsUndefined()
  @IsPassword()
  newPassword?: string;

  @IsString()
  @ValidateIf((dto: UpdateUserProfileDto) => dto.newPassword !== undefined)
  oldPassword?: string;

  @IsUUID(4)
  @IsOptional()
  photoFileId?: string | null;
}
