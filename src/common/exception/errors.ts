import { HttpStatus } from '@nestjs/common';
import { ResponseCodeEnum } from './response-codes.enum';

const badRequestErrors = [
  ResponseCodeEnum.HOTEL_TIMEZONE_INVALID,
  ResponseCodeEnum.HEADER_ERROR,
  ResponseCodeEnum.VALIDATION_FAILED_WITH_CONTEXT,
].map((code) => ({
  code,
  status: HttpStatus.BAD_REQUEST,
}));

const conflictErrors = [
  ResponseCodeEnum.USER_WITH_EMAIL_ALREADY_EXISTS,
  ResponseCodeEnum.USER_WITH_PHONE_NUMBER_EXISTS,
  ResponseCodeEnum.FOREIGN_KEY_VIOLATION_BLOCKED,
].map((code) => ({
  code,
  status: HttpStatus.CONFLICT,
}));

const forbiddenErrors = [ResponseCodeEnum.ACCESS_DENIED].map((code) => ({
  code,
  status: HttpStatus.FORBIDDEN,
}));

const notFoundErrors = [ResponseCodeEnum.NOT_FOUND_WITH_CONTEXT].map((code) => ({
  code,
  status: HttpStatus.NOT_FOUND,
}));

const authorizationErrors = [ResponseCodeEnum.AUTHORIZATION_FAILED].map((code) => ({
  code,
  status: HttpStatus.UNAUTHORIZED,
}));

const serverErrors = [
  ResponseCodeEnum.ROOM_STATUS_UPDATE_FAILED,
  ResponseCodeEnum.QR_CODE_GENERATION_FAILED,
  ResponseCodeEnum.INTERNAL_SERVER_ERROR_WITH_CONTEXT,
].map((code) => ({
  code,
  status: HttpStatus.INTERNAL_SERVER_ERROR,
}));

const dataBaseErrors = [
  { code: ResponseCodeEnum.INVALID_UUID, status: HttpStatus.BAD_REQUEST, pgCode: '22P02' },
  { code: ResponseCodeEnum.NOT_NULL_VIOLATION, status: HttpStatus.BAD_REQUEST, pgCode: '23502' },
  { code: ResponseCodeEnum.FOREIGN_KEY_VIOLATION, status: HttpStatus.CONFLICT, pgCode: '23503' },
];

const errors = [
  ...badRequestErrors,
  ...conflictErrors,
  ...forbiddenErrors,
  ...notFoundErrors,
  ...authorizationErrors,
  ...serverErrors,
];

export const errorStatusMap = new Map<ResponseCodeEnum, HttpStatus>(
  errors.map(({ code, status }) => [code, status]),
);

export const dataBaseErrorsMap = new Map<string, { status: HttpStatus; code: ResponseCodeEnum }>(
  dataBaseErrors.map(({ pgCode, status, code }) => [pgCode, { status, code }]),
);
