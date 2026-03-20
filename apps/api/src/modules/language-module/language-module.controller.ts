import type { Context } from "hono";
import { LanguageModuleReadUseCase } from "./use-cases/language-module-read.usecase.ts";

export class LanguageModuleController {
  async read(c: Context) {
    const useCase = new LanguageModuleReadUseCase();
    const result = await useCase.handle();
    return c.json(result);
  }
}
