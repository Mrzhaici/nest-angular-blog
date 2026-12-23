import zod from "zod";

// 按你 .env 里的实际变量继续增删
export const envSchema = zod.object({
  NODE_ENV: zod
    .enum(['development', 'production', 'test', 'provision'])
    .default('development'),

  PORT: zod.coerce.number().int().min(1).max(65535).default(3000),

  BLOG_DB_TYPE: zod.string().optional(),
  BLOG_DB_HOST: zod.string().optional(),
  BLOG_DB_PORT: zod.coerce.number().int().optional(),
  BLOG_DB_USERNAME: zod.string().optional(),
  BLOG_DB_PASSWORD: zod.string().optional(),
  BLOG_DB_NAME: zod.string().optional(),
  BLOG_DB_CHARSET: zod.string().optional(),
  BLOG_DB_TIMEZONE: zod.string().optional(),
  BLOG_DB_CONNECTION_LIMIT: zod.coerce.number().int().optional(),
  BLOG_DB_CONNECT_TIMEOUT: zod.coerce.number().int().optional(),
  BLOG_DB_SSL: zod.stringbool().optional(),

  BLOG_JWT_SECRET: zod.string().optional(),
  BLOG_JWT_EXPIRES_IN: zod.string().default('2h'),

  BLOG_SESSION_SECRET: zod.string(),
  BLOG_SESSION_ABSOLUTE_TTL: zod.string().default('7d'),
  BLOG_SESSION_IDLE_TTL: zod.string().default('2d'),
});

export type Env = zod.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>) {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('; ');

    throw new Error(`环境变量校验失败：${details}`);
  }

  // 保留 Zod 未声明的系统变量，同时让类型转换后的值覆盖原始字符串
  return { ...config, ...result.data };
}