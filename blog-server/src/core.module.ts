import { translateValidationErrors } from "@common/utile.validException.js";
import { AllExceptionsFilter } from "@core/allExceptionsFilter.js";
import { HelmetMiddleware } from "@core/helmetMiddleware.js";
import { LoggerMiddleware } from "@core/loggerMiddleware.js";
import { RequestContextService } from "@core/requestContext.service.js";
import { TimeoutInterceptor } from "@core/timeoutInterceptor.js";
import { DynamicModule, Global, MiddlewareConsumer, Module, NestModule, RequestMethod, ValidationPipe } from "@nestjs/common";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { minutes, ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { ValidationError } from "class-validator";


@Global()
@Module({})
export class CoreModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(
        LoggerMiddleware,
        HelmetMiddleware,
      )
      .forRoutes({
        path: '{*splat}',
        method: RequestMethod.ALL,
      });
  }

  static forRoot(): DynamicModule {
    return {
      module: CoreModule,
      imports: [
        // 限制请求频率
        ThrottlerModule.forRoot({
          throttlers: [
            {
              ttl: 60000,
              limit: 120,
            },
          ],
        }),
      ],
      providers: [
        RequestContextService,
        // 超时请求中间件
        {
          provide: APP_INTERCEPTOR,
          useClass: TimeoutInterceptor
        },
        // 限制单位请求次数
        {
          provide: APP_GUARD,
          useClass: ThrottlerGuard
        },
        // 全局错误过滤器
        {
          provide: APP_FILTER,
          useClass: AllExceptionsFilter,
        },
        {
          provide: APP_PIPE,
          useValue: new ValidationPipe({
            // 自动删除 DTO 未声明的字段
            whitelist: true,
            // 出现未声明字段时直接返回 400；开发期建议开启
            forbidNonWhitelisted: true,
            // 自动把普通对象转换为 DTO 实例，并做基础类型转换
            transform: true,
            transformOptions: {
              enableImplicitConversion: true,
              exposeDefaultValues: true
            },
            exceptionFactory: (errors: ValidationError[]) => translateValidationErrors(errors)
          }),
        }
      ],
      exports: [RequestContextService],
    }
  }
}