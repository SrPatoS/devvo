import type { Context, Next } from "hono";
import jwt from "jsonwebtoken";
import { environment } from "../../environment.ts";
import { UnauthorizedError, ForbiddenError } from "../error/application.error.ts";
import { AdminAuthModuleModel } from "../../modules/admin/admin-auth-module/admin-auth-module.schema.ts";

export const adminAuthMiddleware = async (context: Context, next: Next) => {
  const authHeader = context.req.header("Authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

  if (!token) {
    throw new UnauthorizedError({ message: "Sessão administrativa não encontrada." });
  }

  try {
    const payload = <{ id: string; isAdmin: boolean }>jwt.verify(token, environment.jwtSecret);

    if (!payload.isAdmin) {
      throw new ForbiddenError({ message: "Acesso negado. Privilégios insuficientes." });
    }

    // Opcional: Validar se o usuário ainda é admin no banco de dados
    const isAdmin = await AdminAuthModuleModel.findOne({
      userId: payload.id,
      isActive: true
    }).lean();

    if (!isAdmin) {
      throw new ForbiddenError({ message: "Acesso negado. Usuário não é mais um administrador." });
    }

    context.set("adminId", payload.id);
    return next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      throw new UnauthorizedError({ message: "Sessão administrativa expirada." });
    }
    throw new UnauthorizedError({ message: "Sessão administrativa inválida." });
  }
};
