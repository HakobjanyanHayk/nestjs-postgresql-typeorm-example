import { SignInProviderEnum } from '@/src/modules/_shared/firebase/authentication/enum/sign-in-provider.enum';

export class FirebaseAuthDto {
  // Only in google
  name?: string;

  // Only in google
  picture?: string;

  email: string;

  firebase: {
    sign_in_provider: SignInProviderEnum;
  };
}

export class FirebaseDecodedAuthDto {
  name?: string;

  picture?: string;

  email: string;

  signInProvider: SignInProviderEnum;
}
