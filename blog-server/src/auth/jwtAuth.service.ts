import { User } from "@constant/user.constant.js";
import { AuthenticationRegistry, JwtBearerProvider, JwtClaims } from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class JwtAuthService extends JwtBearerProvider<User> {
  constructor(
    registry: AuthenticationRegistry,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
    super();
    registry.registerProvider(this);
  }

  protected validate(claims: JwtClaims): User | Promise<User | null | undefined> | null | undefined {
    console.log('JwtClaims:', claims?.sub);
    throw new Error("Method not implemented.");
  }

  /**
 * 通过id查询user信息，不带密码哈希
 * @param id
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

}
