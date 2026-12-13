import type { Context } from "hono";
import { UnitModuleReadUseCase } from "./use-cases/unit-module-read.usecase.ts";
import { UnitModuleGetLessonUseCase } from "./use-cases/unit-module-get-lesson.usecase.ts";
import { UnitModuleGetPracticeUseCase } from "./use-cases/unit-module-get-practice.usecase.ts";

export class UnitModuleController {
  async read(context: Context) {
    const useCase = new UnitModuleReadUseCase();
    const userId = context.get("userId") as string;
    const language = context.req.query("language") ?? "";
    const result = await useCase.handle(userId, language);
    return context.json(result.data);
  }

  async getLessonByUnit(context: Context) {
    const useCase = new UnitModuleGetLessonUseCase();
    const unitId = context.req.param("id") ?? "";
    const result = await useCase.handle(unitId);
    return context.json(result);
  }

  async getPracticeByUnit(context: Context) {
    const useCase = new UnitModuleGetPracticeUseCase();
    const unitId = context.req.param("id") ?? "";
    const result = await useCase.handle(unitId);
    return context.json(result);
  }
}
