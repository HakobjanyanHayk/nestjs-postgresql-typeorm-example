// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { FirebaseAuthService } from './firebase-auth.service';

@Global()
@Module({
  providers: [FirebaseAuthService],
  exports: [FirebaseAuthService],
})
export class FirebaseAuthModule {}
