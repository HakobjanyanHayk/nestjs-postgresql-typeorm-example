import { Module } from '@nestjs/common';
import { PayXService } from '@/src/modules/_shared/payX/payX.service';

@Module({
  providers: [PayXService],
  exports: [PayXService],
})
export class PayXModule {}
