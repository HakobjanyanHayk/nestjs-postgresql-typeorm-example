import { Module } from '@nestjs/common';

import { CronService } from '@/src/modules/cron/cron.service';

@Module({
  imports: [],
  providers: [CronService],
  exports: [CronService],
})
export class CronModule {}
