import { CustomLogger } from './custom-logger.service';
import { isObject } from '../helpers';

export * from './custom-logger.service';
export * from './logger.module';
export * from './logger.middleware';

export function logUnknownError(
  logger: CustomLogger,
  error: unknown,
  messagePrefix?: string,
): void {
  if (error instanceof Error) {
    logger.error(messagePrefix ? messagePrefix + ': ' + error.message : error.message, error.stack);
  } else if (isObject(error)) {
    if (!error['message']) {
      error['message'] = messagePrefix;
    } else {
      error['messagePrefix'] = messagePrefix;
    }
    logger.error(error);
  } else {
    logger.error({
      message: messagePrefix,
      error,
    });
  }
}
