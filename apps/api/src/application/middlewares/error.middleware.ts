import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { AppError } from "../error/application.error.ts";
import type { ApiResponse } from "../api/application.api.ts";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { logger } from "../../logger.ts";

export const errorMiddleware = (app: any) => {
  app.onError((err: unknown, c: Context) => {
    const baseMeta = { timestamp: new Date().toISOString() };
    logger.error(err as any);

    if (err instanceof AppError) {
      const response: ApiResponse = {
        success: false,
        meta: baseMeta,
        message: err.message,
        errors: err.errors ?? [],
      };
      return c.json(response, err.statusCode as ContentfulStatusCode);
    }

    if (err instanceof HTTPException) {
      const response: ApiResponse = {
        success: false,
        meta: baseMeta,
        errors: [],
        message: err.message,
      };
      return c.json(response, err.status);
    }

    const fallbackResponse: ApiResponse = {
      success: false,
      meta: baseMeta,
      errors: [],
      message: "Erro interno do servidor",
    };

    return c.json(fallbackResponse, 500);
  });
};
