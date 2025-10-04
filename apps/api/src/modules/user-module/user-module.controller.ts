import { UserModuleCreateUseCase } from "./use-cases/user-module-create.usecase.ts";
import type { Context } from "hono";

export class UserModuleController {
  async create(context: Context) {
    const useCase = new UserModuleCreateUseCase();
    return context.json({});
  }
}
