import type { Context } from "hono";
import { setCookie, deleteCookie } from "hono/cookie";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { AdminAuthModuleLoginUseCase } from "./use-cases/admin-auth-module-login.usecase.ts";
import { AdminAuthModuleRequestCodeUseCase } from "./use-cases/admin-auth-module-request-code.usecase.ts";
import { environment } from "../../../environment.ts";

export class AdminAuthModuleController {
  async login(context: Context) {
    const body = await context.req.json();
    const useCase = new AdminAuthModuleLoginUseCase();
    const result = await useCase.handle(body);

    if (result.success && result.data?.token) {
      setCookie(context, "admin_token", result.data.token, {
        httpOnly: true,
        secure: environment.isProduction, 
        sameSite: environment.isProduction ? "None" : "Lax",
        domain: environment.apiCookieDomain,
        path: "/",
        maxAge: 60 * 60 * 2,
      });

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

  async me(context: Context) {
    const adminId = context.get("adminId");
    const user = await UserModuleModel.findById(adminId).select("name").lean();

    if (!user) {
      return context.json(
        { success: false, message: "Usuário não encontrado" },
        404
      );
    }

    return context.json({
      success: true,
      data: {
        name: user.name,
      },
    });
  }

  async logout(context: Context) {
    deleteCookie(context, "admin_token", {
      path: "/",
      secure: environment.isProduction,
      sameSite: environment.isProduction ? "None" : "Lax",
      domain: environment.apiCookieDomain,
    });
    return context.json({ success: true });
  }
}
