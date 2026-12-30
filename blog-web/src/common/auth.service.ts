import { HttpClient } from "@angular/common/http";
import { Injectable, signal, WritableSignal } from "@angular/core";
import { UserResponseDto } from "@constant/user.constant";


@Injectable({
  providedIn: "root"
})
export class AuthService {

  /**
   * 当前登陆用户
   */
  readonly user: WritableSignal<UserResponseDto| null>;

  constructor(
    private readonly http: HttpClient
  ) { }
}