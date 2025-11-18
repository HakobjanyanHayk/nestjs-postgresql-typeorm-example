import { Module } from '@nestjs/common';
import { CacheModule } from 'modules/_shared/cache/cache.module';
import { AuthController } from './user-auth.controller';
import { AuthService } from './user-auth.service';
import { UserModule } from '../../user/user.module';

@Module({
  imports: [UserModule, CacheModule],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthUserModule {}
