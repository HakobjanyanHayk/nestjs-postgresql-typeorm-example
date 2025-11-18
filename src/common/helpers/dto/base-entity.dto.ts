import { Exclude, Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsUUID } from 'class-validator';

@Exclude()
export class BaseEntityDto {
  @Expose()
  @IsUUID(4)
  @ApiProperty({ type: String, format: 'uuid', example: 'uuid' })
  id!: string;

  @Expose()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({ type: String, format: 'date-time', example: '2025-03-24 17:39:44.103325+00' })
  createdAt!: Date;

  @Expose()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({ type: String, format: 'date-time', example: '2025-03-24 17:39:44.103325+00' })
  updatedAt!: Date;
}
