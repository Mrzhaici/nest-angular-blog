import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { RequestContextService } from './requestContext.service.js';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';

/**
 * 全局捕获异常过滤器
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {

  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(
    private readonly requestContext: RequestContextService,
  ) { }

  catch(exception: unknown, host: ArgumentsHost) {

    const ctx: HttpArgumentsHost = host.switchToHttp();
    const response: Response = ctx.getResponse<Response>();
    const request: Request = ctx.getRequest<Request>();
    const requestId: string = this.requestContext.getRequestId();

    const { status, message } = this.resolveError(exception);

    const duration: string = new Date().toISOString()

    this.logger.error(
      `[HTTPS] ${requestId} ${request.method} ${request.originalUrl} ` +
      `${request.statusCode} ${duration}ms`
    )

    response.status(status).json({
      code: status,
      message,
      requestId,
      path: request.url,
      timestamp: duration,
    });
  }

  private resolveError(exception: unknown): { status: number, message: string | string[] } {
    if (exception instanceof HttpException) {

      const status: number = exception.getStatus();
      const res: string | object = exception.getResponse();

      if (typeof res === 'string') return { status, message: res };

      if (typeof res === 'object' && res !== null) {
        const body = res as {
          message?: string | string[];
          error?: string;
        };

        return {
          status,
          message: body.message ?? body.error ?? exception.message,
        };
      }
      return { status, message: exception.message };

    } else if (exception instanceof EntityNotFoundError) {
      return {
        status: HttpStatus.NOT_FOUND,
        message: '数据库资源不存在',
      };
    }
    // 获取其他不确定错误，后续完成
    else if ((exception instanceof QueryFailedError)) {
      this.logger.error('全局异常过滤器: 数据库错误');
    }
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: '服务器内部错误',
    };
  }
}