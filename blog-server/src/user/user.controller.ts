import { CreateUserDto, User } from "@constant/user.constant.js";
import { Body, Controller, Get, Post } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";


@Controller('auth')
export class UserController {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) { }

  @Post('sign-up')
  async signUp(@Body() body: CreateUserDto) {
    this.usersRepository.createQueryBuilder()
      .insert()
      .into(User)
      .values(body)
      .execute();
  }

  @Post('sign-in')
  async signIn(@Body() body: CreateUserDto) {
    this.usersRepository.createQueryBuilder()
      .insert()
      .into(User)
      .values(body)
      .execute();
  }
}