import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConsoleLogger, VersioningType } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import type { Request, Response, NextFunction } from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: new ConsoleLogger({
      colors: true,
      logLevels: ["verbose", "debug", "log", "warn", "error", "fatal"],
      // json: true,
    }),
    rawBody: true,
    bodyParser: false
  });

  // JSON 请求体最大 1MB
  app.useBodyParser('json', {
    limit: '1mb',
  });

  // URL-encoded 请求体最大 1MB
  app.useBodyParser('urlencoded', {
    extended: true,
    limit: '1mb',
  });

  app.setGlobalPrefix('api'); // 先设全局前缀（可选）
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1', // 可选：未显式标版本的接口默认归属 v1
  });

  // 解析header中的token
  app.use(cookieParser());
  app.use((req: Request, res: Response, next: NextFunction) => {
      const token = req.cookies?.access_token;

      if (!req.headers.authorization && token) {
        req.headers.authorization = `Bearer ${token}`;
      }

      next();
    },
  );

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
