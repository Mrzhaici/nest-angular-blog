import { Injectable } from "@angular/core";
import { BaseApiClient } from "./base.api";
import { LoginUserModel, UserResponseDto } from "@constant/user.constant";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

/**
 * 后台用户登陆api接口
 */
@Injectable({
  providedIn: 'root'
})
export class AuthApiClientService extends BaseApiClient {

  protected apiPath: string = 'auth/sign-in'

  constructor(
    http: HttpClient,
  ) {
    super(http);
  }

  authLogin(body: LoginUserModel): Observable<UserResponseDto> {
    return this.post<UserResponseDto, LoginUserModel>('auth/sign-in' ,body);
  }

  authMe(): Observable<UserResponseDto> {
    return this.get<UserResponseDto>('auth/me');
  }

}