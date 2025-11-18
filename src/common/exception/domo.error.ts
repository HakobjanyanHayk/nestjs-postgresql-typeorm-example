import { ResponseCodeEnum } from './response-codes.enum';
import { ResponseCodeMessages } from './response-messages';

export interface DomoErrorParams {
  [key: string]: string | number;
}

export class DomoErrorDescription {
  code!: string;

  message!: string;
}

export class DomoError extends Error {
  private _httpStatusHint?: number;

  public get httpStatusHint(): number | undefined {
    return this._httpStatusHint;
  }

  public set httpStatusHint(value: number | undefined) {
    this._httpStatusHint = value;
  }

  constructor(public readonly code: ResponseCodeEnum, private readonly params?: DomoErrorParams) {
    super();
    this.message = this.buildMessage();
  }

  private buildMessage(): string {
    let message = ResponseCodeMessages[this.code] ?? 'Неизвестная ошибка';

    if (this.params) {
      for (const [key, value] of Object.entries(this.params)) {
        message = message.replace(new RegExp(`{{${key}}}`, 'g'), String(value));
      }
    }

    return message;
  }

  getResponse(): DomoErrorDescription {
    return {
      code: this.code,
      message: this.message,
    };
  }
}
