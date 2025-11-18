import { Global, Module } from '@nestjs/common';
import { SesService } from '@/src/modules/_shared/aws/ses/ses.service';

@Global()
@Module({
  providers: [SesService],
  exports: [SesService],
})
export class SesModule {}
