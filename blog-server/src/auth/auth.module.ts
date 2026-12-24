import { Module } from "@nestjs/common";
import { JwtAuth } from "./auth.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@constant/user.constant.js";

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [
    JwtAuth,
  ]
})
export class AuthModule {}