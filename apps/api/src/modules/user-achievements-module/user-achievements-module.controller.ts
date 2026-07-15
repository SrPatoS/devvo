import type { Context } from "hono";
import { UserAchievementsGetByUserUseCase } from "./use-cases/user-achievements-get-by-user.usecase.ts";

export class UserAchievementsModuleController {
  async getUserAchievements(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserAchievementsGetByUserUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }
}
