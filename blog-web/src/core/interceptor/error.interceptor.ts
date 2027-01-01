import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, Observable, throwError } from "rxjs";


@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    return next.handle(req).pipe(

    catchError((error: HttpErrorResponse) => {

      switch (error.status) {

        case 400:
          console.error('请求参数错误');
          break;

        case 401:
          console.error('未登录或登录已过期');
          break;

        case 403:
          console.error('没有访问权限');
          break;

        case 404:
          console.error('请求资源不存在');
          break;

        case 500:
          console.error('服务器内部错误');
          break;

        default:
          console.error('网络请求失败');
          break;
      }

      // 继续向上抛出异常，不要吞掉错误
      return throwError(() => error);

    })

  );
  }
  
}