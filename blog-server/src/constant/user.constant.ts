import { IsDateString, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, Matches, MaxLength } from "class-validator";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UesrSex, UserRole } from "./common.constant.js";
import { Transform } from 'class-transformer';
import { IssuedTokens } from "@nestjs/authentication";

@Entity('user')
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({
    type: "varchar",
    length: 50,
  })
  username: string;

  @Column({
    type: "char",
    length: 100,
    select: false,
  })
  passwordHash: string;

  // 邮箱密文
  @Column({
    name: 'email_cipher',
    type: 'text',
    select: false,
  })
  emailCipher: string | null;

  // 邮箱盲索引，用于唯一约束和登录查询
  @Index({ unique: true })
  @Column({
    name: 'email_hash',
    type: 'char',
    length: 64,
  })
  emailHash: string | null;

  @Column({
    name: 'phone_cipher',
    type: 'text',
    nullable: true,
    select: false,
  })
  phoneCipher: string | null;

  @Index({ unique: true })
  @Column({
    name: 'phone_hash',
    type: 'char',
    length: 64,
    nullable: true,
  })
  phoneHash: string | null;

  @Column({
    name: 'birth_date',
    type: 'date',
    nullable: true,
  })
  birthday?: string;

  @Column({
    type: 'enum',
    enum: UesrSex,
    default: UesrSex.UNKNOWN
  })
  sex: string;

  @Column({
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  avatar?: string;

  @Column({
    type: 'varchar',
    length: 200,
    nullable: true,
  })
  bio?: string;

  @CreateDateColumn({
    name: 'create_time',
    comment: '创建时间',
  })
  createDate: Date;

  @UpdateDateColumn({
    name: 'update_time',
    comment: '更新时间',
  })
  updateDate: Date;
  // 软删除时间：未删除时为 null，删除后自动写入当前时间
  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'datetime',
    nullable: true,
  })
  deletedAt?: Date | null;
}

export class SignInUserDto {
  @IsEmail({}, { message: '邮箱格式不正确' })
  @IsNotEmpty({ message: '邮箱不能为空' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: '密码不能为空' })
  password: string;
}


export class CreateUserDto {
  @IsString()
  @Length(3, 50, { message: '用户名长度必须在 3~50 个字符之间' })
  @Matches(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/, {
    message: '用户名只能包含中文、字母、数字和下划线',
  })
  username: string;

  @IsString()
  @Length(8, 50, { message: '密码长度必须在 8~50 个字符之间' })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)\S{8,50}$/, {
    message: '密码必须包含字母和数字，且不能包含空格',
  })
  password: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  @Matches(/^1[3-9]\d{9}$/, { message: '手机号格式不正确' })
  phone?: string;

  @IsEmail({}, { message: '邮箱格式不正确' })
  @MaxLength(255, { message: '邮箱长度不能超过 255 个字符' })
  @Matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, { message: '邮箱格式不正确' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  email: string;

  @IsOptional()
  @IsDateString({}, { message: '出生日期格式不正确，应为 YYYY-MM-DD' })
  birthday?: string;

  @IsOptional()
  @IsEnum(UesrSex, { message: '性别参数不合法' })
  sex?: UesrSex;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: '头像地址长度不能超过 500 个字符' })
  avatar?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: '个人简介长度不能超过 200 个字符' })
  bio?: string;
}

export class UserResponseDto {
  id: string;
  username: string;
  role: string;
  email: string | null;
  phone?: string | null;
  birthday?: string | null;
  sex: string;
  avatar?: string | null;
  bio?: string | null
  createDate: Date;
  updateDate: Date;
}
