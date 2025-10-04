import type { Context, Next } from "hono";
import { UnauthorizedError } from "../error/application.error.ts";
import { environment } from "../../environment.ts";

export const apiKeyMiddleware = async (context: Context, next: Next) => {
  const apiKey = context.req.header("x-api-key");

  if (!apiKey || apiKey !== environment.apiKey) {
    throw new UnauthorizedError();
  }

  await next();
};
