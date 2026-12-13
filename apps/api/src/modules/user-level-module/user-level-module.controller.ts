import type { Context } from "hono";
import { UserLevelModuleReadUseCase } from "./use-cases/user-level-module-read.usecase.ts";

export class UserLevelModuleController {
  async read(context: Context) {
    const useCase = new UserLevelModuleReadUseCase();
    const userId = context.get("userId") as string;
    const result = await useCase.handle(userId);
    return context.json(result);
  }
}
