import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';
import { RequestContextService } from './requestContext.service.js';


const REQUEST_ID_HEADER = 'x-request-id';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {

  private readonly logger: Logger = new Logger(LoggerMiddleware.name);

  constructor(
    private readonly requestContext: RequestContextService,
  ) { }

  use(req: Request, res: Response, next: NextFunction) {
    const headerValue = req.headers[REQUEST_ID_HEADER];

    const requestId =
      (Array.isArray(headerValue) ? headerValue[0] : headerValue) ??
      randomUUID();

    const startTime: DOMHighResTimeStamp = performance.now();

    res.setHeader(REQUEST_ID_HEADER, requestId);

    // 响应结束后打印访问日志，直接使用闭包中的 requestId
    res.on('finish', () => {
      const duration = Math.round(performance.now() - startTime);

      this.logger.log(
        `[HTTP] ${requestId} ${req.method} ${req.originalUrl} ` +
        `${res.statusCode} ${duration}ms`,
      );
    });

    // 后续 Guard、Pipe、Controller、Service 都能通过 ALS 取到 requestId
    this.requestContext.run({ requestId, startTime }, () => {
      next();
    });
  }
}