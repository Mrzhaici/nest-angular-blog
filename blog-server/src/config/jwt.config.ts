import { AuthenticationModuleOptions, Duration } from "@nestjs/authentication";
import { registerAs } from "@nestjs/config";

/**
 * session配置
 */
export const JwtConfig = registerAs('auth_config', (): AuthenticationModuleOptions => ({
    session: {
      absoluteTtl: process.env.BLOG_JWT_ABSOLUTE_TTL as Duration,
      idleTtl: process.env.BLOG_JWT_IDLE_TTL as Duration,
    },
  }),
);