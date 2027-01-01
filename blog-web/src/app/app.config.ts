import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay, withNoIncrementalHydration } from '@angular/platform-browser';
import { provideTransloco } from '@jsverse/transloco';
import { TranslocoHttpLoader } from '../core/transloco.service';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from '@core/interceptor/auth.interceptor';
import { ErrorInterceptor } from '@core/interceptor/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // 监听全局异常
    provideBrowserGlobalErrorListeners(),
    // 不再依赖 `zone.js`，靠信号（signal）驱动更新
    provideZonelessChangeDetection(),
    // 路由和ssr渲染
    provideRouter(routes), provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
    // HttpClientModule
    provideHttpClient(
      withInterceptorsFromDi(),
    ),
    // 国际化transloco
    provideTransloco({
      config: {
        availableLangs: ['en', 'zh_cn'],
        defaultLang: 'zh_cn',
        reRenderOnLangChange: true,
        fallbackLang: 'zh_cn',
        missingHandler: {
          useFallbackTranslation: true,
        },
      },
      loader: TranslocoHttpLoader,
    }),
    
    // 拦截器
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    },
  ]
};
