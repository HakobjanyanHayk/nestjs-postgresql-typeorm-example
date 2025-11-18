import { Exclude, Expose } from 'class-transformer';
import { BaseEntityDto } from '@domo/common-lib';
import { ApiProperty } from '@nestjs/swagger';

@Exclude()
export class SuperAdminDto extends BaseEntityDto {
  @Expose()
  @ApiProperty({
    type: 'string',
    required: true,
    example: 'test@test.com',
  })
  email!: string;
}
