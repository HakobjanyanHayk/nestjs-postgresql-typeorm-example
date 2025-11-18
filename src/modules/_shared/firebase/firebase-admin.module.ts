import { Global, Module } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { ServiceAccount } from 'firebase-admin';

import credentials from '@/firebase-admin-credentials.json';

@Global()
@Module({})
export class FirebaseAdminModule {
  constructor() {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(credentials as ServiceAccount),
      });
      console.log('✅ Firebase Admin initialized');
    }
  }
}
