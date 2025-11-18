import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '@/src/common/db';

export const USER_EMAI_CONSTRAINT = 'UQ_user_email';

@Entity('user')
@Index(USER_EMAI_CONSTRAINT, ['email'], { unique: true })
export class User extends BaseEntity {
  @Column()
  email!: string;

  @Column()
  password!: string;
}
