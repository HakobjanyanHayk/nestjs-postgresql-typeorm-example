import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response } from 'express';
import { tracer as ddTracer, Tracer } from 'dd-trace';
import { formats } from 'dd-trace/ext';
import { CustomLogger } from './custom-logger.service';
import { Environment } from '../environment';

const amazonTraceId = (headers: { [x: string]: unknown }): string | null => {
  return headers['x-amzn-trace-id'] ? String(headers['x-amzn-trace-id']).split('=')[1] : null;
};

// const graphqlQuery = (body: { query?: string }): { query?: string } =>
//   body.query ? { query: body.query.replace(/\s+/g, ' ') } : {};

const computeRequestEndLogContent = (
  req: Request,
  res: Response,
  requestStartTime: number,
): Record<string, unknown> => {
  const requestEndTime = new Date().getTime();
  const executionDurationMs = requestEndTime - requestStartTime;

  const { url, method, headers } = req;
  const { statusCode, statusMessage } = res;
  const message = 'Ingoing request execution end';

  return {
    method,
    url,
    statusCode,
    statusMessage,
    executionDurationMs,
    message,
    amazonTraceId: amazonTraceId(headers),
    // ...graphqlQuery(req.body),
  };
};

const computeRequestStartLogContent = (req: Request): Record<string, unknown> => {
  const { url, method, headers } = req;
  const message = 'Ingoing request execution start';

  return {
    method,
    url,
    message,
    amazonTraceId: amazonTraceId(headers),
    // ...graphqlQuery(req.body),
  };
};

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private tracer: Tracer;

  constructor(private logger: CustomLogger) {
    this.logger.setContext('LoggerMiddleware');
    this.logger.log('LoggerMiddleware()');
    this.tracer = ddTracer;

    if (process.env['DD_TRACER_ENABLED'] === 'true') {
      this.tracer.init();
      this.tracer.use('graphql');
      this.tracer.use('http', {
        blocklist: /.*\/healthcheck$/,
      });
    }
  }

  use(req: Request, res: Response, next: () => void): void {
    const requestStartLogContent = computeRequestStartLogContent(req);

    this.logger.log(requestStartLogContent);

    const span = this.tracer.scope().active();

    if (span) {
      this.tracer.inject(span.context(), formats.LOG, requestStartLogContent);
    }

    const requestStartTime = new Date().getTime();

    res.on('finish', () => {
      if (process.env.NODE_ENV === Environment.Local) {
        return;
      }

      const requestEndLogContent = computeRequestEndLogContent(req, res, requestStartTime);
      if (span) {
        this.tracer.inject(span.context(), formats.LOG, requestEndLogContent);
      }
      this.logger.log(requestEndLogContent);
    });

    next();
  }
}
