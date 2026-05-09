import type { Context } from "hono";
import { AchievementModuleReadUseCase } from "./use-cases/achievement-module-read.usecase.ts";

export class AchievementModuleController {
  async read(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new AchievementModuleReadUseCase();
    const result = await useCase.handle(userId);
    return context.json({
      success: true,
      message: "Achievements fetched successfully",
      data: result,
    });
  }
}
