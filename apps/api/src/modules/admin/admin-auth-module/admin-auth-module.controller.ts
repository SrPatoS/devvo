import type { Context } from "hono";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { AdminAuthModuleLoginUseCase } from "./use-cases/admin-auth-module-login.usecase.ts";
import { AdminAuthModuleRequestCodeUseCase } from "./use-cases/admin-auth-module-request-code.usecase.ts";
import { environment } from "../../../environment.ts";

export class AdminAuthModuleController {
  async login(context: Context) {
    const body = await context.req.json();
    const useCase = new AdminAuthModuleLoginUseCase();
    const result = await useCase.handle(body);

    // No cookies, the token is returned in the JSON body by the useCase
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
    // No action needed on server for token-based logout (handled by client)
    return context.json({ success: true });
  }
}
