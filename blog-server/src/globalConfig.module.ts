import { DynamicModule, Global, MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module.js';
import { validateEnv } from '@config/app.config.js';
import { blogDatabase } from '@config/db.config.js';
import { LoggerMiddleware } from '@config/loggerMiddleware.js';
import { RequestContextService } from '@core/requestContext.service.js';

@Global()
@Module({
  providers: [
    LoggerMiddleware,
    RequestContextService
  ]
})
export class GlobalConfigModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes("*");
  }

  static forRoot(): DynamicModule {
    const nodeEnv = process.env.NODE_ENV ?? 'development';

    return {
      module: GlobalConfigModule,
      imports: [
        HealthModule,

        ConfigModule.forRoot({
          isGlobal: true,
          cache: true,

          // 环境专属文件优先，通用 .env 兜底；文件不存在会自动跳过
          envFilePath: [`.env.${nodeEnv}`, '.env'],

          load: [blogDatabase],
          validate: validateEnv,
        }),
      ],
      exports: [ConfigModule],
    };
  }
}