import type { Context } from "hono";
import { BannerCompleteUseCase } from "./use-cases/banner-complete.usecase.ts";
import { BannerListActiveUseCase } from "./use-cases/banner-list-active.usecase.ts";

export class BannerModuleController {
  async listActive(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new BannerListActiveUseCase();
    const result = await useCase.handle(userId);
    return context.json(result);
  }

  async complete(context: Context) {
    const userId = context.get("userId") as string;
    const { bannerId } = await context.req.json();
    const useCase = new BannerCompleteUseCase();
    const result = await useCase.handle(userId, bannerId);
    return context.json(result);
  }
}
