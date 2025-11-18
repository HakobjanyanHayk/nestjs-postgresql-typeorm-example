import { Global, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from '@/src/env.validation';

@Global()
@Module({
  imports: [
    ConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'TRIGGER_QUEUE_SERVICE',
        inject: [ConfigService],
        useFactory: (configService: ConfigService<EnvironmentVariables, true>) => ({
          transport: Transport.RMQ,
          options: {
            urls: [configService.get<string>('RABBITMQ_URLS')],
            queue: 'TRIGGER_QUEUE',
            queueOptions: {
              durable: true,
              arguments: {
                'x-queue-type': 'quorum',
              },
            },
          },
        }),
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class RabbitmqModule {}
