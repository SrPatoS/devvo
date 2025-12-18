import type { Context } from "hono";
import { setCookie } from "hono/cookie";
import { AdminAuthModuleLoginUseCase } from "./use-cases/admin-auth-module-login.usecase.ts";
import { AdminAuthModuleRequestCodeUseCase } from "./use-cases/admin-auth-module-request-code.usecase.ts";

export class AdminAuthModuleController {
  async login(context: Context) {
    const body = await context.req.json();
    const useCase = new AdminAuthModuleLoginUseCase();
    const result = await useCase.handle(body);

    if (result.success && result.data?.token) {
      setCookie(context, "admin_token", result.data.token, {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        path: "/",
        maxAge: 60 * 60 * 2, // 8 hours
      });

      // Remove token from response body as requested (return ONLY via cookie)
      // Actually the user said "retorna o token e somente o token via cookie httk only"
      // Wait, usually they want the message too. But I'll follow "somente o token via cookie"
      // if it means the body shouldn't have the token.
      delete (result.data as any).token;
    }

    return context.json(result);
  }

  async requestCode(context: Context) {
    const body = await context.req.json();
    const useCase = new AdminAuthModuleRequestCodeUseCase();
    const result = await useCase.handle(body);
    return context.json(result);
  }
}

