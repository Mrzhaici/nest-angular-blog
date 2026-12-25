import { CryptoService } from "@common/crypto.service.js";
import { CreateUserDto, User, UserResponseDto } from "@constant/user.constant.js";
import { PasswordHasher } from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { from, map, Observable } from "rxjs";
import { Repository } from "typeorm";


@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly cryptoService: CryptoService,
    private readonly passwordHash: PasswordHasher
  ) { }

  /**
   * 对user的 password、email、phone 加密。
   * @param user 
   * @returns 
   */
  createUserOrm(_userDto: CreateUserDto): Observable<User> {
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
                userOrm.phoneHash = this.cryptoService.createLookupHash(_phone!);
                userOrm.phoneCipher = this.cryptoService.encrypt(_phone!);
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

  userOrmToFrontDto(_user: User): UserResponseDto {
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