import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from 'modules/user/user.module';
import { SuperAdminService } from './super-admins.service';
import { SuperAdmin } from './super-admins.entity';
import { SuperAdminController } from './super-admins.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SuperAdmin]), UserModule],
  controllers: [SuperAdminController],
  providers: [SuperAdminService],
  exports: [SuperAdminService],
})
export class SuperAdminModule {}
