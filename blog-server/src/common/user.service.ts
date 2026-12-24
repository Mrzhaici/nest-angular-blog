import { CreateUserDto, User } from "@constant/user.constant.js";
import { PasswordHasher } from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";


@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly passwordHasher: PasswordHasher,
    
  ) {}

  /**
   * 通过id查询user信息，不带密码哈希
   * @param id 
   * @returns 
   */
  findById(id: string): Promise<User | null> {
    return this.userRepository.findOneBy({id});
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