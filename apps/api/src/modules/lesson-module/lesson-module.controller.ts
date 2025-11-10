import type { Context } from "hono";
import { LessonModuleGetByUserUseCase } from "./use-cases/lesson-module-get-by-user.usecase.ts";

export class LessonModuleController {
  async getByUnit(context: Context) {
    const useCase = new LessonModuleGetByUserUseCase();
    const userId = context.get("userId") as string;
    const unitId = context.req.param("id");
    console.log(unitId);
    const result = await useCase.handle(unitId, userId);
    return context.json(result);
  }
}
