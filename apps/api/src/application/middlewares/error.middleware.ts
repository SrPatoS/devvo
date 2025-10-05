import type { Context } from "hono";
import { AppError } from "../error/application.error.ts";
import type { ApiResponse } from "../api/application.api.ts";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { logger } from "../../logger.ts";

export const errorMiddleware = (app: any) => {
  app.onError((err: unknown, c: Context) => {
    const baseMeta = { timestamp: new Date().toISOString() };
    logger.error(err);

    if (err instanceof AppError) {
      const response: ApiResponse = {
        success: false,
        meta: baseMeta,
        errors: err.errors ?? [{ field: "", message: err.message }],
      };
      return c.json(response, err.statusCode as ContentfulStatusCode);
    }

    const fallbackResponse: ApiResponse = {
      success: false,
      meta: baseMeta,
      errors: [{ field: "", message: "Erro interno do servidor" }],
    };

    return c.json(fallbackResponse, 500);
  });
};
