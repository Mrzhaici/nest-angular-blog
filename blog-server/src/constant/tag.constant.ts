import { IsHexColor, IsOptional, IsString, Length, Matches, MaxLength } from "class-validator";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity('tag')
export class Tag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
    comment: "标签名称"
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: '#cf2222',
    comment: '标签颜色',
  })
  color: string;

  @Column({
    type: "varchar",
    length: 200,
    nullable: true,
    comment: "标签描述"
  })
  description: string | null;

  @CreateDateColumn({
    name: 'create_time',
    comment: '创建时间',
    precision: 6
  })
  createDate: Date;

  @UpdateDateColumn({
    name: "update_time",
    comment: "更新时间",
    precision: 6
  })
  updateDate: Date;

}

export class CreateTagDto {
  @IsString()
  @Length(1, 50, { message: '标签名称长度必须在 1~50 个字符之间' })
  @Matches(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/, {
    message: '标签名称只能包含中文、字母、数字和下划线',
  })
  name: string;

  @IsOptional()
  @IsHexColor()
  color?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  description?: string | null;
}

export class TagResponseDto {
  id: string;
  name: string;
  color: string | null;
  description: string | null;
  createDate: Date;
  updateDate: Date;
}
