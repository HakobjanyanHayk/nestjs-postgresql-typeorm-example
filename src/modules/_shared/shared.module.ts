// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { AwsModule } from './aws/aws.module';
import { AccessModule } from './access/access.module';
import { GoogleModule } from '@/src/modules/_shared/google/google.module';
import { ExcelModule } from '@/src/modules/_shared/excel/excel.module';
import { FirebaseModule } from '@/src/modules/_shared/firebase/firebase.module';
import { AlgoliaModule } from '@/src/modules/_shared/algolia/algolia.module';
import { AmeriaModule } from '@/src/modules/_shared/payments/ameria/ameria.module';
import { InecoModule } from '@/src/modules/_shared/payments/ineco/ineco.module';
import { PayXModule } from '@/src/modules/_shared/payX/payX.module';

@Global()
@Module({
  imports: [
    AwsModule,
    FirebaseModule,
    GoogleModule,
    AccessModule,
    ExcelModule,
    AlgoliaModule,
    AmeriaModule,
    InecoModule,
    PayXModule,
  ],
  exports: [
    AwsModule,
    FirebaseModule,
    GoogleModule,
    AccessModule,
    ExcelModule,
    AlgoliaModule,
    AmeriaModule,
    InecoModule,
    PayXModule,
  ],
})
export class SharedModule {}
