import { CreateUserDto, SignInUserDto, User, UserResponseDto } from "@constant/user.constant.js";
import { Body, Controller, Delete, Get, HttpCode, Post, Res } from "@nestjs/common";
import { from, map, Observable, of, switchMap, tap } from "rxjs";
import { AuthService } from "./auth.service.js";
import { CurrentUser, Public, TokenService } from "@nestjs/authentication";
import type { Response } from 'express';
import { Throttle } from "@nestjs/throttler";

@Controller('auth')
export class AuthController {
  
  constructor(
    private authService: AuthService,
    private readonly tokenService: TokenService
  ) { }
  
  /**
   * 前端用户刷新页面重新获取user信息
   * @param user 
   * @returns 
  */
 @Get('me')
 findMeByToken(
   @CurrentUser() user: User,
  ): Observable<UserResponseDto> {
    return of(this.authService.toResponseDto(user));
  }
  
  /**
   * 注册user
   * @param body 
   * @returns 
  */
  @Public()
  @Post('sign-up')
  signUp(@Body() body: CreateUserDto): Observable<UserResponseDto> {
    return this.authService.signUp(body);
  }
  
  /**
   * 登陆user
   * @param body 
   * @param res 
   * @returns 
  */
 @Public()
 @Throttle({ default: { limit: 30, ttl: 60000 } })
  @Post('sign-in')
  signIn(
    @Body() body: SignInUserDto,
    @Res({ passthrough: true }) res: Response,
  ): Observable<UserResponseDto> {
    return this.authService.login(body)
      .pipe(
        switchMap((_userDto: UserResponseDto) => {
          return from(
            this.tokenService.issue(
              _userDto.id,
              {
                method: 'password',
              }),
          ).pipe(
            tap(_tokens => {
              //TODO: 后续完善
              res.cookie('access_token', _tokens.accessToken, {
                httpOnly: true,   // 后续完善
                secure: false, // 本地 HTTP 调试用 false；生产 HTTPS 用 true
                // secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/api',
                maxAge: _tokens.expiresIn * 1000,
              });
            }),
            map(_tokens => _userDto),
          );
        }),
      );
  }

  /**
   * 退出登陆，后续实现该接口。
   * @param body 
   * @returns 
   */
  @Post('sign-out')
  signOut(@Body() body: SignInUserDto): { message: string } {
    return { message: '退出成功！' };
  }

  /**
   * 注销账号，待完善
   * @param body 
   */
  @Delete('me')
  @HttpCode(200)
  deactivateAccount(@CurrentUser() user: User) {
    return this.authService.softDeleteById(user.id);
  }
}