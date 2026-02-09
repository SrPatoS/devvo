import type { Context } from "hono";
import { BetaTestModuleCreateUseCase } from "./use-cases/beta-test-module-create.usecase.ts";

export class BetaTestModuleController {
  async create(context: Context) {
    const body = await context.req.json();
    const useCase = new BetaTestModuleCreateUseCase();
    const result = await useCase.handle(body);
    return context.json(result);
  }
}
