// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { S3Module } from './s3/s3.module';
import { SesModule } from '@/src/modules/_shared/aws/ses/ses.module';

@Global()
@Module({
  imports: [S3Module, SesModule],
  exports: [S3Module, SesModule],
})
export class AwsModule {}
