import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { CoreModule } from './core.module.js';
import { GlobalConfigModule } from './globalConfig.module.js';
import { HealthModule } from './health/health.module.js';
import { UserModule } from './user/user.module.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { UserService } from '@common/user.service.js';
import { CryptoService } from '@common/crypto.service.js';

@Module({
  imports: [
    CoreModule.forRoot(),
    GlobalConfigModule.forRoot(),
    AuthModule,
    HealthModule,
    UserModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // UserService,
    CryptoService
  ],
})
export class AppModule { }
