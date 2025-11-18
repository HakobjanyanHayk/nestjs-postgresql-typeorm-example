import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig, HttpStatusCode } from 'axios';
import { SellerOrder } from '@Schemas';
import {
  PayXAuth,
  PayXFns,
  PayXResponse,
} from '@/src/modules/_shared/payX/interfaces/common.interface';
import { EnvironmentVariables } from '@/src/env.validation';
import {
  IAuthorizeRequest,
  IAuthorizeResponse,
} from '@/src/modules/_shared/payX/interfaces/authorize-client.interface';
import {
  IPrintRequest,
  IPrintResponse,
} from '@/src/modules/_shared/payX/interfaces/print.interface';

@Injectable()
export class PayXService {
  private api = 'https://store.payx.am/api';

  private AUTH: PayXAuth = {
    userName: this.configService.get<string>('PAY_X_USERNAME'),
    password: this.configService.get<string>('PAY_X_PASSWORD'),
  };

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables, true>,
    private readonly httpService: HttpService,
  ) {}

  private async payXApiCall<Req, Res>(
    method: PayXFns,
    body: Req,
    config: AxiosRequestConfig = {},
  ): Promise<PayXResponse<Res>> {
    const url = `${this.api}/${method}`;

    try {
      const response = await this.httpService.axiosRef.post<Res>(url, body, config);
      // console.log(response.data, 'response from payX');
      // console.log(response.status, 'status from payX');
      // console.log(response.headers, 'header from payX');

      return response;
    } catch (e) {
      console.log(e, 'ee');
      //TODO: Log all PayX errors
      throw e;
    }
  }

  async authorizeClient(): Promise<string> {
    const response = await this.payXApiCall<IAuthorizeRequest, IAuthorizeResponse>(
      'Login/LoginUser',
      this.AUTH,
    );

    if (response.status === HttpStatusCode.Ok) {
      return response.headers.token;
    }

    throw new UnauthorizedException('Could not authorize PayX client');
  }

  async printHdm(token: string, order: SellerOrder): Promise<IPrintResponse> {
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const hdmPayload: IPrintRequest = {
      ...this.AUTH,
      cardAmount: order.commissionPrice,
      uniqueCode: order.orderNumber.toString(),
      products: [
        {
          adgCode: '63.99', // IT Ծառայություն
          goodCode: order.orderNumber.toString(),
          goodName: 'IT Ծառայություն',
          quantity: 1,
          unit: 'հատ',
          price: order.commissionPrice,
          dep: 3,
        },
      ],
    };

    const response = await this.payXApiCall<IPrintRequest, IPrintResponse>(
      'Hdm/Print',
      hdmPayload,
      config,
    );

    if (response.status === HttpStatusCode.Ok) {
      return response.data;
    }

    throw new UnauthorizedException('Could not Print EHDM');
  }
}
