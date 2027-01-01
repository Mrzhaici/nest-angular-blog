import { Injectable, signal, WritableSignal } from "@angular/core";
import { UserResponseDto } from "@constant/user.constant";


@Injectable({
  providedIn: "root"
})
export class UserService {

  /**
   * 当前登陆用户
   */
  readonly user: WritableSignal<UserResponseDto| null> = signal<UserResponseDto| null>(null);

}