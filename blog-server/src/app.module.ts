import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { CoreModule } from './core.module.js';
import { GlobalConfigModule } from './globalConfig.module.js';
import { HealthModule } from './router/health/health.module.js';
import { AuthModule } from './router/auth/auth.module.js';
import { ShareModule } from './share.module.js';
import { ArticleModule } from './router/article/article.module.js';
import { TagModule } from './router/tag/tag.module.js';

@Module({
  imports: [
    CoreModule.forRoot(),
    GlobalConfigModule.forRoot(),
    ShareModule,
    HealthModule,
    AuthModule,
    ArticleModule,
    TagModule
  ],
  controllers: [
    AppController
  ]
})
export class AppModule { }
