import { Global, Module } from '@nestjs/common';
import * as Redis from 'ioredis';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from '../../../env.validation';
import { CacheService, RedisClientProvider } from './cache.service';

@Global()
@Module({
  imports: [],
  controllers: [],
  providers: [
    {
      provide: RedisClientProvider,
      useFactory: (configService: ConfigService<EnvironmentVariables, true>): Redis.Redis => {
        return new Redis.Redis({
          host: configService.get('REDIS_HOST', { infer: true }),
          port: configService.get('REDIS_PORT', { infer: true }),
        });
      },
      inject: [ConfigService<EnvironmentVariables, true>],
    },
    CacheService,
  ],
  exports: [CacheService],
})
export class CacheModule {}
