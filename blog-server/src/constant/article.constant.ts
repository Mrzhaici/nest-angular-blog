import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.constant.js';

export enum ArticleStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

@Entity('article')
export class Article {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index('idx_article_user')
  @Column({
    name: 'user_id',
    length: 36
  })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({
    name: 'user_id'
  })
  user: User;

  @Column({
    length: 200
  })
  title: string;

  /**
   * 用于文章分享，如对接微信公众号、朋友圈等
   */
  @Column({
    length: 220,
    unique: true,
    nullable: true
  })
  slug: string;

  /**
   * 文章简介，可用于文章搜索关键字
   */
  @Column({
    length: 500,
    nullable: true
  })
  summary: string | null;

  @Column({
    type: 'longtext'
  })
  content: string;

  /**
   * 封面图片
   */
  @Column({
    name: 'cover_image',
    length: 500,
    nullable: true
  })
  coverImage: string | null;

  @Column({
    type: 'varchar',
    length: 20,
    default: ArticleStatus.DRAFT,
  })
  status: ArticleStatus;

  /**
   * 文章浏览量
   */
  @Column({
    name: 'view_count',
    type: 'int',
    unsigned: true,
    default: 0,
  })
  viewCount: number;

  /**
   * 定时发布时间
   */
  @Column({
    name: 'published_at',
    type: 'datetime',
    precision: 6,
    nullable: true
  })
  publishedAt: Date | null;

  @CreateDateColumn({
    name: 'create_time',
    type: 'datetime',
    precision: 6
  })
  createTime: Date;

  @UpdateDateColumn({
    name: 'update_time',
    type: 'datetime',
    precision: 6
  })
  updateTime: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'datetime',
    precision: 6,
    nullable: true
  })
  deletedAt: Date | null;
}