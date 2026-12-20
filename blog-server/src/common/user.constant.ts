import { IsBoolean, IsInt, IsOptional, IsString } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('user')
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ nullable: true })
  name: string;

  @Column({ type: 'int' })
  age: number

  @Column({default: '未知'})
  sex: string;

  @Column({default: true})
  isActive: boolean;
}

export class CreateUserDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsInt()
  age: number;

  @IsString()
  @IsOptional()
  sex?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}