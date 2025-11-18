// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { TranslationModule } from '@/src/modules/_shared/google/translation/translation.module';

@Global()
@Module({
  imports: [TranslationModule],
  exports: [TranslationModule],
})
export class GoogleModule {}
