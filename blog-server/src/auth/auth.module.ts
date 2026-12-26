import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@constant/user.constant.js";
import { AuthService } from "./auth.service.js";
import { JwtAuthService } from "./jwtAuth.service.js";




@Module({
  imports: [
    TypeOrmModule.forFeature([User])
  ],
  controllers: [
    AuthController
  ],
  providers: [
    AuthService,
    JwtAuthService
  ]
})
export class AuthModule { }