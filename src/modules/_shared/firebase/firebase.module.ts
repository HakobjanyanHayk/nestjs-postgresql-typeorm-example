// eslint-disable-next-line check-file/folder-naming-convention
import { Global, Module } from '@nestjs/common';
import { CloudMessagingModule } from './cloud-messaging/cloud-messaging.module';
import { FirebaseAuthModule } from '@/src/modules/_shared/firebase/authentication/firebase-auth.module';

@Global()
@Module({
  imports: [CloudMessagingModule, FirebaseAuthModule],
  exports: [CloudMessagingModule, FirebaseAuthModule],
})
export class FirebaseModule {}
