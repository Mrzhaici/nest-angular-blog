import { Controller, Get } from "@nestjs/common";


@Controller('auth')
export class UserController {

  @Get('sign-up')
  private async CreateUserInfo() {
    console.log('注册用户')
  }
}