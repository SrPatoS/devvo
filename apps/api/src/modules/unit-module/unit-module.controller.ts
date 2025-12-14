import type { Context } from "hono";
import { UnitModuleReadUseCase } from "./use-cases/unit-module-read.usecase.ts";

export class UnitModuleController {
  async read(context: Context) {
    const useCase = new UnitModuleReadUseCase();
    const userId = context.get("userId") as string;
    const language = context.req.query("language");
    const result = await useCase.handle(userId, language);
    return context.json(result);
  }
}
