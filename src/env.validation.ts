import { IsEnum, IsNumber, IsString } from 'class-validator';

export enum Environment {
  Development = 'development',
  Production = 'production',
}

export class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV!: Environment;

  @IsNumber()
  SERVER_PORT!: number;

  @IsString()
  TYPEORM_CONNECTION!: string;

  @IsString()
  TYPEORM_URL!: string;

  @IsString()
  TYPEORM_ENTITIES!: string;

  @IsString()
  TYPEORM_MIGRATIONS!: string;

  @IsString()
  TYPEORM_MIGRATIONS_DIR!: string;

  // We must keep all booleans as strings as long as this issue is not resolved: https://github.com/typestack/class-transformer/issues/550
  @IsString()
  TYPEORM_SYNCHRONIZE!: string;

  @IsNumber()
  SWAGGER_ENABLED!: number;

  @IsString()
  REDIS_HOST!: string;

  @IsString()
  REDIS_PORT!: string;

  @IsString()
  REDIS_PASSWORD!: string;

  // We must keep all booleans as strings as long as this issue is not resolved: https://github.com/typestack/class-transformer/issues/550
  @IsString()
  SEND_ERROR_LOGS_TO_CLIENT!: string;

  @IsString()
  JWT_SECRET!: string;

  @IsString()
  JWT_EXPIRES_IN!: string;

  @IsString()
  JWT_REFRESH_EXPIRES_IN!: string;

  // We must keep all booleans as strings as long as this issue is not resolved: https://github.com/typestack/class-transformer/issues/550
  @IsString()
  AUTH_COOKIE_SECURE!: string;

  // AWS
  @IsString()
  AWS_ACCESS_KEY_ID!: string;

  @IsString()
  AWS_SECRET_ACCESS_KEY!: string;

  @IsString()
  AWS_REGION!: string;

  @IsString()
  AWS_IMAGE_BUCKET_NAME!: string;

  @IsString()
  AWS_VIDEO_BUCKET_NAME!: string;

  @IsString()
  RABBITMQ_URLS!: string;

  @IsString()
  ENCRYPTION_KEY!: string;

  @IsString()
  TRACE_COLLECTOR_URL!: string;

  @IsString()
  OTEL_SERVICE_NAME!: string;

  @IsString()
  BOT_LINK!: string;

  @IsString()
  ALGOLIA_APP_ID!: string;

  @IsString()
  ALGOLIA_WRITE_API_KEY!: string;

  @IsString()
  ALGOLIA_READ_API_KEY!: string;
}
