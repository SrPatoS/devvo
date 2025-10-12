import type { Context } from "hono";
import { AuthModuleLoginUseCase } from "./use-cases/auth-module-login.usecase.ts";
import { AuthModuleRefreshTokenUseCase } from "./use-cases/auth-module-refresh-token.use-case.ts";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";
import { AuthModuleLogoutUseCase } from "./use-cases/auth-module-logout.usecase.ts";

export class AuthModuleController {
  async login(context: Context) {
    const useCase = new AuthModuleLoginUseCase();
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = await useCase.handle({
      ...body,
      ip: ip,
      userAgent: context.req.header("user-agent") || "unknown",
    });
    return context.json(result);
  }

  async refreshToken(context: Context) {
    const useCase = new AuthModuleRefreshTokenUseCase();
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = await useCase.handle({
      refreshToken: body.refreshToken,
      expiredAccessToken: body.expiredAccessToken,
      ip: ip,
      userAgent: context.req.header("user-agent") || "unknown",
    });
    return context.json(result);
  }

  async logout(context: Context) {
    const useCase = new AuthModuleLogoutUseCase();
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const result = await useCase.handle(userId, body.refreshToken);
    return context.json(result);
  }

  async session(context: Context) {
    return context.json({ success: true, message: "Sessão válida" });
  }
}
