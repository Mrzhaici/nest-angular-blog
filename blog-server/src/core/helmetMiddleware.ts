// src/common/middleware/helmet.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import { ConfigService } from '@nestjs/config';

/**
 * 设置安全头
 */
@Injectable()
export class HelmetMiddleware implements NestMiddleware {

  private readonly helmetHandler: ReturnType<typeof helmet>;

  constructor(private readonly configService: ConfigService) {

    const isProd = this.configService.get('NODE_ENV') === 'production';

    this.helmetHandler = helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],

          // Angular 未使用 nonce 时，通常需要保留内联样式
          styleSrc: ["'self'", "'unsafe-inline'"],

          scriptSrc: ["'self'"],
          fontSrc: ["'self'", 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:'],

          // 前后端分离时，这里必须包含 Nest API 域名和 WebSocket 域名
          connectSrc: ["'self'"],

          baseUri: ["'self'"],
          formAction: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],

          // 仅生产 HTTPS 环境开启；开发环境移除该指令
          upgradeInsecureRequests: isProd ? [] : null,
        },
      },

      crossOriginResourcePolicy: { policy: 'same-site' },
      xFrameOptions: { action: 'deny' },

      // 确认全站 HTTPS 后建议一起加上
      strictTransportSecurity: {
        maxAge: 63072000,
        includeSubDomains: true,
        preload: true,
      },
    });
  }

  use(req: Request, res: Response, next: NextFunction) {
    this.helmetHandler(req, res, next);
  }
}