import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { UserService } from "./user.service";
import { AuthApiClientService } from "@core/api/auth.api.service";
import { catchError, map, of } from "rxjs";
import { UserResponseDto } from "@constant/user.constant";

/**
 * 用户认证、登陆，路由守卫
 */
@Injectable({
  providedIn: "root"
})
export class authGuard implements CanActivate {

  constructor(
    private router: Router,
    private userService: UserService,
    private authApiClientService: AuthApiClientService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
    if (this.userService.user()) {
      return true
    }
    return this.authApiClientService.authMe()
      .pipe(
        map((_user: UserResponseDto) => {
          if (_user) {
            this.userService.user.set(_user);
            return true
          }
          return this.toLogin('auth');
        }),
        catchError((_error) => {
          return of(this.toLogin(state.url));
        }),
      );
  }

  private toLogin(returnUrl: string): UrlTree {
    return this.router.createUrlTree(['/auth'], {
      queryParams: { returnUrl },
    });
  }

}