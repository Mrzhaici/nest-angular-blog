import { Module } from "@nestjs/common";
import { UserController } from "./user.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "@constant/user.constant.js";
import { UserService } from "./user.service.js";




@Module({
  imports: [
    TypeOrmModule.forFeature([User])
  ],
  controllers: [
    UserController
  ],
  providers: [UserService]
})
export class UserModule {}