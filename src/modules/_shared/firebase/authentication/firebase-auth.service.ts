// eslint-disable-next-line check-file/folder-naming-convention
import { Injectable } from '@nestjs/common';
import admin from 'firebase-admin';
import { GoError, INVALID_TOKEN } from '@Common/exception';
import { FirebaseDecodedAuthDto } from '@/src/modules/_shared/firebase/authentication/dto/firebase-auth.dto';
import { SignInProviderEnum } from '@/src/modules/_shared/firebase/authentication/enum/sign-in-provider.enum';

@Injectable()
export class FirebaseAuthService {
  async loginFirebaseUser(idToken: string): Promise<FirebaseDecodedAuthDto> {
    return admin
      .auth()
      .verifyIdToken(idToken)
      .then((res) => ({
        name: res.name,
        picture: res.picture,
        email: res.email,
        signInProvider: res.firebase.sign_in_provider as SignInProviderEnum,
      }))
      .catch(() => {
        throw new GoError(INVALID_TOKEN, 'Invalid "FirebaseToken"');
      });
  }
}
