import { BuyerAccountTypeEnum } from '@/src/modules/buyer/enums/buyer-account-type.enum';

export enum SignInProviderEnum {
  'google.com' = 'google.com',
  'apple.com' = 'apple.com',

  // 'anonymous' = 'anonymous',
  // 'password' = 'password',
  // 'facebook.com' = 'facebook.com',
  // 'github.com' = 'github.com',
  // 'twitter.com' = 'twitter.com',
  // 'microsoft.com' = 'microsoft.com',
  // 'yahoo.com' = 'yahoo.com',
  // 'phone' = 'phone',
  // 'playgames.google.com' = 'playgames.google.com',
  // 'gc.apple.com' = 'gc.apple.com',
  // 'custom' = 'custom',

  // 'linkedin.com' = 'linkedin.com',
  // 'saml.' = 'saml.',
  // 'oidc.' = 'oidc.',
}

export const SignInProviderToAccountType: {
  [key in SignInProviderEnum]: BuyerAccountTypeEnum;
} = {
  [SignInProviderEnum['google.com']]: BuyerAccountTypeEnum.google,
  [SignInProviderEnum['apple.com']]: BuyerAccountTypeEnum.apple,
};
