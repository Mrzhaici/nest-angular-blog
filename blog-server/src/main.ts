import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConsoleLogger, VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      colors: true,
      logLevels: ["verbose", "debug", "log", "warn", "error", "fatal"],
      json: true,
    })
  });

  app.setGlobalPrefix('api'); // 先设全局前缀（可选）
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1', // 可选：未显式标版本的接口默认归属 v1
  });

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
