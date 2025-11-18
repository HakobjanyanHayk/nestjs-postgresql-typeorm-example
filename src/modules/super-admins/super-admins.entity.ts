import { Column, Entity } from 'typeorm';
import { BaseEntity } from '@/src/common/db';

@Entity('super_admins')
export class SuperAdmin extends BaseEntity {
  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;
}
