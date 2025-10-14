import type { Context } from "hono";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";
import { UnitModuleReadUseCase } from "./use-cases/unit-module-read.usecase.ts";

export class UnitModuleController {
  async read(context: Context) {
    const useCase = new UnitModuleReadUseCase();
    const userId = context.get("userId") as string;
    const result = await useCase.handle(userId);
    return context.json(result);
  }
}
