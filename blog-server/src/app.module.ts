import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { CoreModule } from './core.module.js';
import { GlobalConfigModule } from './globalConfig.module.js';
import { HealthModule } from './health/health.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ShareModule } from './share.module.js';
import { ArticleModule } from './article/article.module.js';
import { JwtAuthService } from './auth/jwtAuth.service.js';

@Module({
  imports: [
    CoreModule.forRoot(),
    GlobalConfigModule.forRoot(),
    ShareModule,
    HealthModule,
    AuthModule,
    ArticleModule
  ],
  controllers: [
    AppController
  ]
})
export class AppModule { }
