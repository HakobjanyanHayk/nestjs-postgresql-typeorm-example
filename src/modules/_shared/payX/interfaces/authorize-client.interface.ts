import { PayXAuth } from '@/src/modules/_shared/payX/interfaces/common.interface';

export interface IAuthorizeResponse {
  message: 'Login successfully';
}

export interface IAuthorizeRequest extends PayXAuth {}
