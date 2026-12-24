import { validateEnv } from '@config/env.config.js';
import { blogDatabase } from '@config/db.config.js';
import { authJwtConfig } from '@config/jwt.config.js';
import { AuthenticationModule, AuthenticationModuleOptions } from '@nestjs/authentication';
import { DynamicModule, Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';

@Global()
@Module({})
export class GlobalConfigModule {

  static forRoot(): DynamicModule {
    const nodeEnv = process.env.NODE_ENV ?? 'development';

    return {
      module: GlobalConfigModule,
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          cache: true,
          // 环境专属文件优先，通用 .env 兜底；文件不存在会自动跳过
          envFilePath: [`.env.${nodeEnv}`, '.env'],

          load: [
            blogDatabase,
            authJwtConfig
          ],
          validate: validateEnv,
        }),
        
        TypeOrmModule.forRootAsync({
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => 
            configService.getOrThrow<TypeOrmModuleOptions>('blog_db_database'),
        }),

        AuthenticationModule.forRootAsync({
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => 
            configService.getOrThrow<AuthenticationModuleOptions>('auth_jwt_config'),
          globalGuard: false,
        })
      ],

      exports: [
        ConfigModule
      ],
    };
  }
}