import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";

/**
 * 数据库配置
 */
export const blogDatabase = registerAs('blog_db_database', (): TypeOrmModuleOptions => {
  return {
  type: 'mysql',
  host: process.env.BLOG_DB_HOST,
  port: Number(process.env.BLOG_DB_PORT),
  username: process.env.BLOG_DB_USERNAME,
  password: process.env.BLOG_DB_PASSWORD,
  database: process.env.BLOG_DB_NAME,
  charset: process.env.BLOG_DB_CHARSET,
  timezone: process.env.BLOG_DB_TIMEZONE,
  connectTimeout: Number(process.env.BLOG_DB_CONNECT_TIMEOUT),
  logging: ['error', 'warn', 'migration'],
  synchronize: true,  // 上线前请设置 false, 防止生产环境意外修改表结构
  retryAttempts: 3,   // 数据库连接失败最多重试10次
  retryDelay: 2000,    // 每次重试间隔 3000ms（3秒）
  autoLoadEntities: true, // 自动加载所有 forFeature 注册的实体，不用手动写entities数组
  extra: {
    connectionLimit: Number(process.env.BLOG_DB_CONNECTION_LIMIT),
  },
}})

