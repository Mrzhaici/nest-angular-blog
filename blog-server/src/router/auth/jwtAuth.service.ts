import { User } from "@constant/user.constant.js";
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service.js";

@Injectable()
export class JwtAuthService extends JwtBearerProvider<User> {
  constructor(
    registry: AuthenticationRegistry,
    private readonly authService: AuthService
  ) {
    super();
    registry.registerProvider(this);
  }

  /**
   * 通过token获取用户信息，查询不到返回错误信息。
   * @param claims 
   * @returns 
   */
  protected async validate(claims: JwtClaims): Promise<User | null | undefined> {
    const userId = claims.sub;
    console.log('validate_userId:', userId);
    if(userId) {
      const user =  await this.authService.findById(userId);
      if (!user) {
        throw new UnauthorizedException('用户不存在或已注销');
      }
      return user;
    }

    throw new UnauthorizedException('用户未登陆，请先登录');
    // 这里返回的对象会成为 request.user
  }

}
