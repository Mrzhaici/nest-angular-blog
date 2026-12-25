import { CreateUserDto, User } from "@constant/user.constant.js";
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims, PasswordHasher } from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class JwtAuth extends JwtBearerProvider<User> {
  constructor(
    registry: AuthenticationRegistry,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly passwordHasher: PasswordHasher,
  ) {
    super();
    registry.registerProvider(this);
  }

  protected validate(claims: JwtClaims): User | Promise<User | null | undefined> | null | undefined {
    throw new Error("Method not implemented.");
  }

  /**
 * 通过id查询user信息，不带密码哈希
 * @param id 
 * @returns 
 */
  findById(id: string): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  findByEmailWithPassWord(id: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .select('user.password')
      .where('user.email = :email', { id })
      .getOne();
  }

  async register(userDto: CreateUserDto) {
    const passwordHash = await this
  }

}
