import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { CoreModule } from './core.module.js';
import { GlobalConfigModule } from './globalConfig.module.js';
import { HealthModule } from './health/health.module.js';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ShareModule } from './share.module.js';

@Module({
  imports: [
    CoreModule.forRoot(),
    GlobalConfigModule.forRoot(),
    ShareModule,
    AuthModule,
    HealthModule,
    UserModule
  ],
  controllers: [AppController],
})
export class AppModule { }
