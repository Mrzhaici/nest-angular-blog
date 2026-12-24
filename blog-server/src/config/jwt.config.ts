import { AuthenticationModuleOptions, Duration, JwsAlgorithm } from "@nestjs/authentication";
import { registerAs } from "@nestjs/config";

/**
 * session配置
 */
export const authJwtConfig = registerAs('auth_jwt_config', (): AuthenticationModuleOptions => ({
  accessToken: {
    key: process.env.BLOG_JWT_SECRET!,
    alg: process.env.BLOG_JWT_ALG as JwsAlgorithm,
    issuer: process.env.BLOG_JWT_ISSUER,
    audience: 'blog-web',
    ttl: process.env.BLOG_JWT_TTL as Duration,
  },
  refreshToken: false,
}),
);