// eslint-disable-next-line check-file/folder-naming-convention
import { ApiProperty } from '@nestjs/swagger';
import { CompletedPart } from '@aws-sdk/client-s3/dist-types/models/models_0';
import { IsArray, IsEnum, IsInt, IsString } from 'class-validator';
import { Field, InputType } from '@nestjs/graphql';
import { ExtendedS3MultipartEnum } from '@Enums';

@InputType()
class CompletedPartDto {
  @ApiProperty()
  @Field()
  @IsString()
  ETag: string;

  @ApiProperty()
  @Field()
  @IsInt()
  PartNumber: number;
}

@InputType()
export class CreateMultipartUploadDto {
  @ApiProperty()
  @Field()
  @IsString()
  fileName: string;

  // TODO: Add a custom validation for the content type depending on the allowed content types
  @ApiProperty()
  @Field()
  @IsString()
  contentType: string;

  @ApiProperty({
    default: ExtendedS3MultipartEnum.temp,
  })
  @IsEnum(ExtendedS3MultipartEnum)
  @Field(() => ExtendedS3MultipartEnum)
  path: ExtendedS3MultipartEnum;

  // @ApiProperty({
  //   description: 'The row id of the object that the file is associated with',
  //   example: '60f1b1b3b3b3b3b3b3b3b3b3',
  //   required: false,
  // })
  // @Field({ nullable: true })
  // @IsString()
  // @IsMongoId()
  // @ValidateIf((o) => o.path === ExtendedS3MultipartEnum.seller_profile_image)
  // rowId?: string;
}

@InputType()
export class GetPresignedUrlDto {
  @ApiProperty()
  @IsString()
  @Field()
  uploadId: string;

  @ApiProperty()
  @IsInt()
  @Field()
  partNumber: number;

  @ApiProperty()
  @IsString()
  @Field()
  key: string;
}

@InputType()
export class CompleteMultipartUploadDto {
  @ApiProperty()
  @IsString()
  @Field()
  uploadId: string;

  @ApiProperty()
  @IsString()
  @Field()
  key: string;

  @ApiProperty()
  @IsArray()
  @Field(() => [CompletedPartDto])
  parts: CompletedPart[];
}

@InputType()
export class AbortMultipartUploadDto {
  @ApiProperty()
  @IsString()
  @Field()
  uploadId: string;

  @ApiProperty()
  @IsString()
  @Field()
  key: string;
}
