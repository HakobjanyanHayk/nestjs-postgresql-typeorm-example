import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import apiMetrics from 'prometheus-api-metrics';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { EnvironmentVariables } from './env.validation';

export const urlPrefix = 'user-ms';

async function bootstrap(): Promise<void> {
  const { AppModule } = await import('./app.module');
  const logger = new Logger();
  const app = await NestFactory.create(AppModule, { logger });

  app.setGlobalPrefix(urlPrefix);

  app.use(bodyParser.json());
  app.use(cookieParser());
  app.use(apiMetrics());
  const configService = app.get(ConfigService<EnvironmentVariables, true>);

  const SWAGGER_ENABLED = configService.get('SWAGGER_ENABLED', { infer: true });
  if (SWAGGER_ENABLED === 1) {
    const options = new DocumentBuilder()
      .setTitle('User-ms API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, options);

    // JSON and YAML files are available at `${path}-json` and `${path}-yaml`
    SwaggerModule.setup(`${urlPrefix}/swagger`, app, document);
  }

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // 1. Starting user-ms as microservice to communicate with other microservices
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [configService.get<string>('RABBITMQ_URLS', { infer: true })],
      queue: 'user_ms_queue',
      prefetchCount: 1,
      queueOptions: {
        durable: true,
        arguments: {
          'x-queue-type': 'quorum',
        },
      },
    },
  });

  await app.startAllMicroservices();
  const server = await app.listen(configService.get('SERVER_PORT', { infer: true }));

  server.keepAliveTimeout = 60000;
}

void bootstrap();
