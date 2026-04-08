import type { Context } from "hono";
import { AdminUnitModuleCreateUseCase } from "./use-cases/admin-unit-module-create.usecase.ts";
import { AdminUnitModuleReadUseCase } from "./use-cases/admin-unit-module-read.usecase.ts";
import { AdminUnitModuleUpdateUseCase } from "./use-cases/admin-unit-module-update.usecase.ts";
import { AdminUnitModuleDeleteUseCase } from "./use-cases/admin-unit-module-delete.usecase.ts";
import { AdminUnitModuleGenerateAIUseCase } from "./use-cases/admin-unit-module-generate-ai.usecase.ts";
import { AdminUnitModuleValidateAIUseCase } from "./use-cases/admin-unit-module-validate-ai.usecase.ts";
import { AdminUnitModuleFixAIUseCase } from "./use-cases/admin-unit-module-fix-ai.usecase.ts";

export class AdminUnitModuleController {
  async read(c: Context) {
    const useCase = new AdminUnitModuleReadUseCase();
    const page = c.req.query("page");
    const limit = c.req.query("limit");
    const search = c.req.query("search");
    
    const result = await useCase.handle({ page, limit, search });
    return c.json(result);
  }

  async create(c: Context) {
    const useCase = new AdminUnitModuleCreateUseCase();
    const data = (c.req as any).valid.body;
    const result = await useCase.handle(data);
    return c.json(result);
  }

  async generateAI(c: Context) {
    const useCase = new AdminUnitModuleGenerateAIUseCase();
    const data = await c.req.json();
    const result = await useCase.handle(data);
    return c.json(result);
  }

  async validateAI(c: Context) {
    const useCase = new AdminUnitModuleValidateAIUseCase();
    const id = c.req.param("id");
    let useOllama = false;
    try {
      const body = await c.req.json();
      useOllama = !!body.useOllama;
    } catch (e) {
      // Body might be empty
    }
    const result = await useCase.handle(id, useOllama);
    return c.json(result);
  }

  async fixAI(c: Context) {
    const useCase = new AdminUnitModuleFixAIUseCase();
    const id = c.req.param("id");
    const { feedback, recommendations } = await c.req.json();
    const result = await useCase.handle(id, feedback, recommendations);
    return c.json(result);
  }

  async update(c: Context) {
    const useCase = new AdminUnitModuleUpdateUseCase();
    const id = c.req.param("id");
    const data = (c.req as any).valid.body;
    const result = await useCase.handle(id, data);
    return c.json(result);
  }

  async delete(c: Context) {
    const useCase = new AdminUnitModuleDeleteUseCase();
    const id = c.req.param("id");
    const result = await useCase.handle(id);
    return c.json(result);
  }
}
