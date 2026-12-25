import { CreateUserDto, User, UserResponseDto } from "@constant/user.constant.js";
import { Body, Controller, Post } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserService } from "./user.service.js";
import { from, map, Observable, switchMap, tap } from "rxjs";


@Controller('auth')
export class UserController {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private userService: UserService
  ) { }

  @Post('sign-up')
  signUp(@Body() body: CreateUserDto): Observable<UserResponseDto> {
    return this.userService.createUserOrm(body)
      .pipe(
        switchMap((_user) =>
          from(this.usersRepository.save(_user)),
        ),
        map(_userOrm => {
          return this.userService.userOrmToFrontDto(_userOrm);
        })
      )
  }

  @Post('sign-in')
  signIn(@Body() body: CreateUserDto) {
    this.usersRepository.createQueryBuilder()
      .insert()
      .into(User)
      .values(body)
      .execute();
  }
}