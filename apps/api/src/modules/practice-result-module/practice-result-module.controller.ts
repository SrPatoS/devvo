import type { Context } from "hono";
import { PracticeResultModuleCreateUseCase } from "./use-cases/practice-result-module-create.usecase.ts";
import { PracticeResultModuleIndicatorsUseCase } from "./use-cases/practice-result-module-indicators.usecase.ts";

export class PracticeResultModuleController {
  async create(context: Context) {
    const useCase = new PracticeResultModuleCreateUseCase();
    const body = await context.req.json();
    const userId = context.get("userId") as string;
    const result = await useCase.handle(body, userId);
    return context.json(result);
  }

  async indicators(context: Context) {
    const useCase = new PracticeResultModuleIndicatorsUseCase();
    const userId = context.get("userId") as string;
    const result = await useCase.handle(userId);
    return context.json(result);
  }
}
