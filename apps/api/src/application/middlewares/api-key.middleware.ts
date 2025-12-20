import type { Context, Next } from "hono";
import { environment } from "../../environment.ts";
import { UnauthorizedError } from "../error/application.error.ts";

export const apiKeyMiddleware = async (context: Context, next: Next) => {
  const apiKey = context.req.header("x-api-key");
  const isMetrics = context.req.path === "/metrics";

  if (isMetrics) {
    const authHeader = context.req.header("Authorization");
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

    if (apiKey !== environment.prometheusApiKey && bearerToken !== environment.prometheusApiKey) {
      throw new UnauthorizedError();
    }
    return next();
  }

  if (!apiKey || apiKey !== environment.apiKey) {
    throw new UnauthorizedError();
  }

  await next();
};
