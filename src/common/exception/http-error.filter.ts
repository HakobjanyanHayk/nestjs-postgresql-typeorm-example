import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';
import { DomoError } from './domo.error';
import { ResponseCodeEnum } from './response-codes.enum';
import { ResponseCodeMessages } from './response-messages';
import { dataBaseErrorsMap, errorStatusMap } from './errors';
import { safeJSONStringify } from './utils';
import { ValidationFailedError } from './validation.error';

@Catch()
export class HttpErrorFilter implements ExceptionFilter {
  private sendResponse(
    response: Response,
    statusCode: number,
    code: ResponseCodeEnum,
    message?: string,
  ): void {
    response.status(statusCode).json({
      code,
      message: message ?? ResponseCodeMessages[code] ?? 'Неизвестная ошибка',
    });
  }

  private sendValidationErrorResponse(response: Response, additionalParams: unknown): void {
    response.status(HttpStatus.BAD_REQUEST).json({
      code: ResponseCodeEnum.VALIDATION_FAILED,
      message: 'Ошибка валидации',
      additionalParams,
    });
  }

  private mapHttpStatusToEnum(status: number): ResponseCodeEnum {
    const statusName = HttpStatus[status] as keyof typeof ResponseCodeEnum;

    return ResponseCodeEnum[statusName] ?? ResponseCodeEnum.INTERNAL_SERVER_ERROR;
  }

  // eslint-disable-next-line complexity
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctxType = host.getType();
    if (ctxType !== 'http') {
      return;
    }

    const logger = new Logger(HttpErrorFilter.name);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response<{ status: number }>>();

    if (exception instanceof DomoError) {
      logger.log({
        message: 'ErrorFilter caught DomoError',
        stack: exception.stack,
        name: exception.name,
        httpStatusHint: exception.httpStatusHint,
      });

      const statusCode =
        exception.httpStatusHint ?? errorStatusMap.get(exception.code) ?? HttpStatus.BAD_REQUEST;
      this.sendResponse(response, statusCode, exception.code, exception.message);
    } else if (exception instanceof EntityNotFoundError) {
      logger.warn({
        message: `ErrorFilter caught EntityNotFoundError "${exception.message}"`,
        stack: exception.stack,
        name: exception.name,
      });
      this.sendResponse(response, HttpStatus.NOT_FOUND, ResponseCodeEnum.NOT_FOUND);
    } else if (exception instanceof QueryFailedError) {
      logger.warn({
        message: `ErrorFilter caught QueryFailedError "${
          exception.driverError.message ?? exception.message
        }"`,
        stack: exception.stack,
        name: exception.name,
      });
      const pgCode = exception.driverError?.code;
      const dataBaseErrors = dataBaseErrorsMap.get(pgCode);
      if (dataBaseErrors) {
        this.sendResponse(response, dataBaseErrors.status, dataBaseErrors.code);
      } else {
        this.sendResponse(response, HttpStatus.CONFLICT, ResponseCodeEnum.CONFLICT);
      }
    } else if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const responseObject = exception.getResponse();
      logger.warn({
        message: `ErrorFilter caught HttpException "${
          exception.message
        }" response ${safeJSONStringify(responseObject)}`,
        stack: exception.stack,
        name: exception.name,
        statusCode,
      });
      const codeEnum = this.mapHttpStatusToEnum(statusCode);
      this.sendResponse(response, statusCode, codeEnum);
    } else if (exception instanceof ValidationFailedError) {
      const responseObject = exception.getResponse();

      logger.warn({
        message: `ErrorFilter caught ValidationFailedError "${
          exception.message
        }" response ${safeJSONStringify(responseObject)}`,
        stack: exception.stack,
        name: exception.name,
      });

      this.sendValidationErrorResponse(response, responseObject.additionalParams);
    } else if (exception instanceof Error) {
      logger.error({
        message: `ErrorFilter caught Error Exception "${exception.message}"`,
        stack: exception.stack,
        name: exception.name,
      });
      this.sendResponse(
        response,
        HttpStatus.INTERNAL_SERVER_ERROR,
        ResponseCodeEnum.INTERNAL_SERVER_ERROR,
      );
    } else {
      logger.error({
        message: `ErrorFilter caught unknown exception "${safeJSONStringify(exception as any)}"`,
      });
      this.sendResponse(
        response,
        HttpStatus.INTERNAL_SERVER_ERROR,
        ResponseCodeEnum.INTERNAL_SERVER_ERROR,
        ResponseCodeMessages[ResponseCodeEnum.INTERNAL_SERVER_ERROR],
      );
    }
  }
}
