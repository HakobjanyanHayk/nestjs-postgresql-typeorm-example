import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from './user.service';
import { CacheModule } from 'modules/_shared/cache/cache.module';
import { User } from './user.entity';

@Module({
  imports: [CacheModule, TypeOrmModule.forFeature([User])],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
