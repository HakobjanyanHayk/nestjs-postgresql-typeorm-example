import { Injectable, OnModuleInit } from '@nestjs/common';
import { Cron, CronExpression, SchedulerRegistry } from '@nestjs/schedule';

import { ConfigService } from '@nestjs/config';
import { CronNamesEnum } from './enum/cron-names.enum';
import { Environment, EnvironmentVariables } from '@/src/env.validation';

@Injectable()
export class CronService implements OnModuleInit {
  private readonly APP_ENV = this.configService.get<Environment>('APP_ENV', {
    infer: true,
  }) as Environment;

  constructor(
    private readonly schedulerRegistry: SchedulerRegistry,
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {}

  private readonly JobsToDisableOnDev: CronNamesEnum[] = [
    CronNamesEnum.CHECK_OVERDUE_SELLER_ORDERS,
    CronNamesEnum.SCHEDULED_ORDERS_NOTIFICATIONS,
  ];

  // Disable jobs based on environment
  onModuleInit(): void {
    setTimeout(() => {
      try {
        switch (this.APP_ENV) {
          case Environment.Development:
            this.JobsToDisableOnDev.forEach((job) => {
              this.schedulerRegistry.getCronJob(job)?.stop();
            });
            break;
          default:
            break;
        }
      } catch (error) {
        console.log('Error disabling jobs based on environment', error);
      }
    }, 1000);
  }

  @Cron(CronExpression.EVERY_MINUTE, { name: CronNamesEnum.CHECK_OVERDUE_SELLER_ORDERS })
  async checkOverdueSellerOrders(): Promise<void> {
    // await this.sellerOrderService.handleOverdueSellerOrders();
    // await this.sellerOrderService.handleOverdueSellerOrderDeliveries();
  }

  @Cron(CronExpression.EVERY_DAY_AT_6AM, { name: CronNamesEnum.SCHEDULED_ORDERS_NOTIFICATIONS })
  async handleScheduledOrders(): Promise<void> {
    // await this.sellerOrderService.handleScheduledOrders();
  }
}
