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
    type: "varchar",
    length: 200,
    nullable: true,
    comment: "标签描述"
  })
  description: string | null;

  @CreateDateColumn({
    name: 'create_time',
    comment: '创建时间'
  })
  createDate: Date;

  @UpdateDateColumn({
    name: "update_time",
    comment: "更新时间"
  })
  updateDate: Date;

}