import { z, ZodError } from "zod";
import type { Context, Next } from "hono";
import type { ZodType } from "zod";
import { BadRequestError } from "../error/application.error.ts";

export const validationMiddleware = <T>(schema: ZodType<T>) => {
  return async (c: Context, next: Next) => {
    try {
      const body = await c.req.json();
      const parsed = schema.parse(body);

      c.req.valid = { ...(c.req.valid ?? {}), body: parsed } as any;

      await next();
    } catch (err) {
      if (err instanceof ZodError) {
        throw new BadRequestError({
          message: "Erro de validação",
          errors: err.issues.map((issue) => ({
            field: issue.path.join(".") || "(root)",
            message: issue.message,
          })),
        });
      }
      throw new BadRequestError({ message: "Body inválido" });
    }
  };
};
