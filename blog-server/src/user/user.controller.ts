import { CreateUserDto, SignInUserDto, User, UserResponseDto } from "@constant/user.constant.js";
import { Body, Controller, Post, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserService } from "./user.service.js";
import { from, map, Observable, of, switchMap, tap } from "rxjs";
import { CryptoService } from "@common/crypto.service.js";
import { PasswordHasher } from "@nestjs/authentication";


@Controller('auth')
export class UserController {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private userService: UserService,
    private readonly cryptoService: CryptoService,
    private readonly passwordHash: PasswordHasher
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
  signIn(@Body() body: SignInUserDto) {
    const emailHash: string = this.cryptoService.createLookupHash(body?.email);
    return of(emailHash).pipe(
      switchMap((_user) =>
        from(
          this.usersRepository
            .createQueryBuilder('user')
            .addSelect([
              'user.passwordHash',
              'user.emailCipher',
              'user.phoneCipher',
            ])
            .where('user.emailHash = :emailHash', { emailHash })
            .getOne(),
        ).pipe(
          switchMap((_userOrm) =>
            from(
              this.passwordHash.verify(
                body?.password,
                _userOrm?.passwordHash,
              ),
            ).pipe(
              map((passwordValid) => {
                if (!_userOrm || !passwordValid) {
                  throw new UnauthorizedException('邮箱或密码错误');
                }
                return this.userService.userOrmToFrontDto(_userOrm);
              }),
            ),
          ),
        ),
      ),
    );
  }
}