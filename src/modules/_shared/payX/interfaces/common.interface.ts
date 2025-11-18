import { HttpStatusCode } from 'axios';

export interface PayXAuth {
  // ClientID: string;
  userName: string;
  password: string;
}

export type PayXFns = 'Login/LoginUser' | 'Hdm/Print';

export type PayXResponse<Res> = {
  data: Res | undefined;
  status: HttpStatusCode;
  headers: any;
};
