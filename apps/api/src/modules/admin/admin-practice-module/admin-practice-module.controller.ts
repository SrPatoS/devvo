import type { Context } from "hono";
import { AdminPracticeModuleCreateUseCase } from "./use-cases/admin-practice-module-create.usecase.ts";
import { AdminPracticeModuleReadUseCase } from "./use-cases/admin-practice-module-read.usecase.ts";
import { AdminPracticeModuleUpdateUseCase } from "./use-cases/admin-practice-module-update.usecase.ts";
import { AdminPracticeModuleDeleteUseCase } from "./use-cases/admin-practice-module-delete.usecase.ts";

export class AdminPracticeModuleController {
  async read(c: Context) {
    const lessonId = c.req.param("lessonId");
    const result = await new AdminPracticeModuleReadUseCase().handle(lessonId);
    return c.json(result);
  }

  async create(c: Context) {
    const data = (c.req as any).valid.body;
    const result = await new AdminPracticeModuleCreateUseCase().handle(data);
    return c.json(result);
  }

  async update(c: Context) {
    const id = c.req.param("id");
    const data = (c.req as any).valid.body;
    const result = await new AdminPracticeModuleUpdateUseCase().handle(id, data);
    return c.json(result);
  }

  async delete(c: Context) {
    const id = c.req.param("id");
    const result = await new AdminPracticeModuleDeleteUseCase().handle(id);
    return c.json(result);
  }
}
