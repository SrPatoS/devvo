import type { Context } from "hono";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";
import { UserAchievementsGetByUserUseCase } from "./use-cases/user-achievements-get-by-user.usecase.ts";

export class UserAchievementsModuleController {
  async example(context: Context) {
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = {
      message: "Exemplo de endpoint para user-achievements-module",
      data: body,
      ip,
    };
    return context.json(result);
  }

  async getUserAchievements(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserAchievementsGetByUserUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }
}
