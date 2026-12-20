import { RequestContextService } from '@core/requestContext.service.js';
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Request, Response, NextFunction } from 'express';

const REQUEST_ID_HEADER = 'x-request-id';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {

  constructor(
    private readonly requestContext: RequestContextService,
  ) {}

  private readonly logger = new Logger(LoggerMiddleware.name, { timestamp: true });

  use(req: Request, res: Response, next: NextFunction) {

    const incomingId = req.headers[REQUEST_ID_HEADER];

    const requestId =
      (Array.isArray(incomingId) ? incomingId[0] : incomingId) ||
      randomUUID();

    const context = {
      requestId,
      startTime: performance.now(),
    };

    res.setHeader('X-Request-ID', requestId);

    this.requestContext.run(context, () => {
      res.on('finish', () => {
        const duration = Math.round(
          performance.now() - context.startTime,
        );

        this.logger.log(
          `[HTTP] ${requestId} ${req.method} ${req.originalUrl} ` +
          `${res.statusCode} ${duration}ms`,
        );
      });

      next();
    });
  }
}