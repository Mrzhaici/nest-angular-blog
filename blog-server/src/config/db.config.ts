import { registerAs } from "@nestjs/config";

/**
 * 数据库配置
 */
export const blogDatabase = registerAs('blog_db_database', () => ({
  type: process.env.DB_TYPE,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  // entities: [User],
  synchronize: true,

  etryAttempts: 3,   // 数据库连接失败最多重试10次
  retryDelay: 2000,    // 每次重试间隔 3000ms（3秒）
  autoLoadEntities: true, // 自动加载所有 forFeature 注册的实体，不用手动写entities数组
}))

