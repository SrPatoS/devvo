import type { Context } from "hono";
import { AdminLessonModuleCreateUseCase } from "./use-cases/admin-lesson-module-create.usecase.ts";
import { AdminLessonModuleReadUseCase } from "./use-cases/admin-lesson-module-read.usecase.ts";
import { AdminLessonModuleUpdateUseCase } from "./use-cases/admin-lesson-module-update.usecase.ts";
import { AdminLessonModuleDeleteUseCase } from "./use-cases/admin-lesson-module-delete.usecase.ts";

export class AdminLessonModuleController {
  async read(c: Context) {
    const unitId = c.req.param("unitId");
    const result = await new AdminLessonModuleReadUseCase().handle(unitId);
    return c.json(result);
  }

  async create(c: Context) {
    const data = (c.req as any).valid.body;
    const result = await new AdminLessonModuleCreateUseCase().handle(data);
    return c.json(result);
  }

  async update(c: Context) {
    const id = c.req.param("id");
    const data = (c.req as any).valid.body;
    const result = await new AdminLessonModuleUpdateUseCase().handle(id, data);
    return c.json(result);
  }

  async delete(c: Context) {
    const id = c.req.param("id");
    const result = await new AdminLessonModuleDeleteUseCase().handle(id);
    return c.json(result);
  }
}
