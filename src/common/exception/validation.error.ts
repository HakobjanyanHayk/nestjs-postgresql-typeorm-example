import { ValidationError } from 'class-validator';
import { DomoError, DomoErrorDescription } from './domo.error';
import { ResponseCodeEnum } from '@/src/common/exception/response-codes.enum';

export interface IValidationError {
  field: string;
  errors: {
    constraint: string;
    description: string;
  }[];
  children?: IValidationError[];
}

export class ValidationFailedError extends DomoError {
  private readonly validationErrors: IValidationError[];

  constructor(validationErrors: ValidationError[]) {
    super(ResponseCodeEnum.VALIDATION_FAILED);

    this.validationErrors = this.formatValidationErrors(validationErrors);
  }

  getResponse(): DomoErrorDescription & { additionalParams: IValidationError[] } {
    return {
      ...super.getResponse(),
      additionalParams: this.validationErrors,
    };
  }

  private formatValidationErrors(validationErrors: ValidationError[]): IValidationError[] {
    return validationErrors.map((error) => {
      const errors = Object.entries(error.constraints || {}).map(([key, value]) => {
        return {
          constraint: key,
          description: value,
        };
      });

      const formattedError: IValidationError = {
        field: error.property,
        errors,
      };

      if (error.children?.length) {
        formattedError.children = this.formatValidationErrors(error.children);
      }

      return formattedError;
    });
  }
}
