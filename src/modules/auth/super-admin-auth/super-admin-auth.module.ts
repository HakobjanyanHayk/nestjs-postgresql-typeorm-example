import { Module } from '@nestjs/common';
import { SuperAdminModule } from 'modules/super-admins/super-admins.module';
import { CacheModule } from 'modules/_shared/cache/cache.module';
import { SuperAdminAuthService } from './super-admin-auth.service';
import { SuperAdminAuthController } from './super-admin-auth.controller';

@Module({
  imports: [SuperAdminModule, CacheModule],
  controllers: [SuperAdminAuthController],
  providers: [SuperAdminAuthService],
  exports: [SuperAdminAuthService],
})
export class SuperAdminAuthModule {}
