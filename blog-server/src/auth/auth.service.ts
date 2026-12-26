import { CryptoService } from "@common/crypto.service.js";
import { CreateUserDto, SignInUserDto, User, UserResponseDto } from "@constant/user.constant.js";
import { IssuedTokens, PasswordHasher, TokenService } from "@nestjs/authentication";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { from, map, Observable, of, switchMap } from "rxjs";
import { Repository } from "typeorm";


@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly cryptoService: CryptoService,
    private readonly passwordHash: PasswordHasher,
  ) { }

  /**
   * 注册user
   * @param user 
   * @returns 
   */
  signUp(user: CreateUserDto): Observable<UserResponseDto> {
    return this.createUserOrm(user)
      .pipe(
        switchMap((_user: User) =>
          from(this.usersRepository.save(_user))
        ),
        map((_userOrm: User) => this.userOrmToFrontDto(_userOrm))
      )
  }

  /**
   * 登陆、验证
   * @param user 
   * @returns 
   */
  login(dto: SignInUserDto): Observable<UserResponseDto> {
    const emailHash = this.cryptoService.createLookupHash(dto.email);
    return from(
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
      switchMap((_userOrm: User | null) => {
        if (!_userOrm) {
          throw new UnauthorizedException('邮箱或密码错误');
        }
        return from(
          this.passwordHash.verify(dto.password, _userOrm.passwordHash),
        ).pipe(
          map((_passwordValid: boolean) => {
            if (!_passwordValid) {
              throw new UnauthorizedException('邮箱或密码错误');
            }
            return this.userOrmToFrontDto(_userOrm);
          }),
        );
      }),
    );
  }

  /**
   * 对user的 password、email、phone 加密。
   * @param user 
   * @returns 
   */
  private createUserOrm(_userDto: CreateUserDto): Observable<User> {
    const _password: string = _userDto.password;
    const _email: string = _userDto.email;
    const _phone: string | undefined = _userDto.phone;
    const userOrm: User = this.usersRepository.create();
    return from(this.passwordHash.hash(_password))
      .pipe(
        map(_passwordHash => {
          for (const key in _userDto) {
            switch (key) {
              case 'phone':
                if (_phone) {
                  userOrm.phoneHash = this.cryptoService.createLookupHash(_phone!);
                  userOrm.phoneCipher = this.cryptoService.encrypt(_phone!);
                }
                break;
              case 'email':
                userOrm.emailHash = this.cryptoService.createLookupHash(_email);
                userOrm.emailCipher = this.cryptoService.encrypt(_email);
                break;
              case 'password':
                userOrm.passwordHash = _passwordHash;
                break;
              case 'username':
                userOrm.username = _userDto.username;
                break;
              case 'birthday':
                userOrm.birthday = _userDto.birthday;
                break;
              case 'sex':
                userOrm.sex = _userDto.sex!;
                break;
              case 'bio':
                userOrm.bio = _userDto.bio;
                break;
            }
          }
          return userOrm;
        }),
      );

  }

  private userOrmToFrontDto(_user: User): UserResponseDto {
    const userDto = new UserResponseDto();
    userDto.id = _user.id;
    userDto.username = _user.username;
    userDto.role = _user.role;
    userDto.email = _user.emailCipher
      ? this.cryptoService.decrypt(_user.emailCipher)
      : null;

    userDto.phone = _user.phoneCipher
      ? this.cryptoService.decrypt(_user.phoneCipher)
      : null;

    userDto.birthday = _user.birthday ?? null;
    userDto.sex = _user.sex;
    userDto.avatar = _user.avatar ?? null;
    userDto.bio = _user.bio ?? null;
    userDto.createDate = _user.createDate;
    userDto.updateDate = _user.updateDate;

    return userDto;
  }


}