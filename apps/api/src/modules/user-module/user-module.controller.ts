import { UserModuleCreateUseCase } from "./use-cases/user-module-create.usecase.ts";
import type { Context } from "hono";
import { UserModuleUpdateUseCase } from "./use-cases/user-module-update.usecase.ts";

export class UserModuleController {
  async create(context: Context) {
    const useCase = new UserModuleCreateUseCase();
    const body = await context.req.json();
    const result = await useCase.handle(body);
    return context.json(result);
  }

  async update(context: Context) {
    const useCase = new UserModuleUpdateUseCase();
    const body = await context.req.json();
    const id = context.req.param("id");
    const result = await useCase.handle(id, body);
    return context.json(result);
  }
}
