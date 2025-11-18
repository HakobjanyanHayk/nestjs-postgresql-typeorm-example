import { Global, Module } from '@nestjs/common';
import { AlgoliaService } from '@/src/modules/_shared/algolia/algolia.service';

@Global()
@Module({
  providers: [AlgoliaService],
  exports: [AlgoliaService],
})
export class AlgoliaModule {}
