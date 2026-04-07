import type { Context, Next } from "hono";
import { environment } from "../../environment.ts";
import { DragonflyDbProvider } from "../../providers/dragonflydb/dragonflydb.provider.ts";

/**
 * Global Rate Limit Middleware using Redis (DragonflyDB)
 * Limits requests based on API Key or IP Address
 */
export const rateLimitMiddleware = async (c: Context, next: Next) => {
  // Skip rate limiting in test environment
  if (environment.isTest) {
    return await next();
  }

  const dragonfly = DragonflyDbProvider.getInstance();
  
  if (!dragonfly || !dragonfly.client) {
    return await next();
  }

  const redis = dragonfly.client;
  
  // Identify exclusively by IP address (crucial for protecting against brute-force/DDoS)
  const ip = c.req.header("x-forwarded-for")?.split(",")[0] || "unknown";
  const idValue = ip;
  
  const key = `ratelimit:${idValue}`;

  try {
    // Increment request count
    const count = await redis.incr(key);

    // Set expiration on the first request of the window
    if (count === 1) {
      await redis.expire(key, environment.rateLimitDuration);
    }

    const remaining = Math.max(0, environment.rateLimitPoints - count);

    // Set standard rate limit headers
    c.header("X-RateLimit-Limit", environment.rateLimitPoints.toString());
    c.header("X-RateLimit-Remaining", remaining.toString());

    if (count > environment.rateLimitPoints) {
      return c.json(
        { 
          error: "Too Many Requests", 
          message: `O limite de ${environment.rateLimitPoints} requisições por minuto foi excedido.` 
        }, 
        429
      );
    }
  } catch (error) {
    // Fail open: if Redis is down, allow the request but log the error
    console.error("[RateLimit] Redis error:", error);
  }

  return await next();
};
