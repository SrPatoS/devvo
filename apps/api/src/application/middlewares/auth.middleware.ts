import type { Context, Next } from "hono";
import jwt from "jsonwebtoken";
import { environment } from "../../environment.ts";
import { UnauthorizedError } from "../error/application.error.ts";

export const authMiddleware = async (context: Context, next: Next) => {
  const authHeader = context.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new UnauthorizedError();
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    throw new UnauthorizedError();
  }

  try {
    const payload = <{ id: string }>jwt.verify(token, environment.jwtSecret);
    context.set("userId", payload.id);
    return next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      throw new UnauthorizedError({ message: "Token expirado" });
    }
    throw new UnauthorizedError({ message: "Token inválido" });
  }
};
