import { Module } from '@nestjs/common';
import { QrService } from 'modules/_shared/qr/qr.service';

@Module({
  providers: [QrService],
  exports: [QrService],
})
export class QrModule {}
