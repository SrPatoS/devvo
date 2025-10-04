import { UserModuleCreateUseCase } from "./use-cases/user-module-create.usecase.ts";
import type { Context } from "hono";

export class UserModuleController {
  async create(context: Context) {
    const useCase = new UserModuleCreateUseCase();
    const body = await context.req.json();
    const result = await useCase.handle(body);
    return context.json(result);
  }
}
