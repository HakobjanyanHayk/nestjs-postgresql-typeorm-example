import { Exclude, Expose } from 'class-transformer';
import { BaseEntityDto } from '@/src/common/helpers/dto/base-entity.dto';

@Exclude()
export class UserDto extends BaseEntityDto {
  @Expose()
  email!: string;
}
