import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
  ValidationPipe,
} from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { AuthModule as CommonAuthModule } from 'modules/auth/user-ms-auth';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { UserModules } from 'modules/modules';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { CronModule } from 'modules/cron/cron.module';
import { HealthController } from 'modules/health';
import { EnvironmentVariables } from './env.validation';
import { HttpErrorFilter } from './common/exception/http-error.filter';
import { ValidationFailedError } from '@/src/common/exception/validation.error';

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({
      validate: makeValidatorForClass(EnvironmentVariables),
      isGlobal: true,
      ignoreEnvFile: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvironmentVariables, true>) => ({
        type: configService.get('TYPEORM_CONNECTION'),
        synchronize: configService.get('TYPEORM_SYNCHRONIZE') === 'true',
        entities: configService.get('TYPEORM_ENTITIES').split(','),
        url: configService.get('TYPEORM_URL'),
      }),
      inject: [ConfigService],
    }),

    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'static'),
      serveRoot: '/static/',
    }),

    CommonAuthModule.forRoot<EnvironmentVariables>(),
    CronModule,

    ...UserModules,
  ],
  controllers: [HealthController],
  providers: [
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
        exceptionFactory(e) {
          return new ValidationFailedError(e);
        },
      }),
    },
    {
      provide: APP_FILTER,
      useFactory: () => {
        return new HttpErrorFilter();
      },
      inject: [ConfigService<EnvironmentVariables>],
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(LoggerMiddleware)
      .exclude({ path: '/healthcheck', method: RequestMethod.ALL })
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
