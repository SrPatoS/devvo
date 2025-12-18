import type { Context } from "hono";
import { AdminDashboardModuleGetStatsUseCase } from "./use-cases/admin-dashboard-module-get-stats.usecase.ts";


export class AdminDashboardModuleController {
  async getStats(context: Context) {
    const useCase = new AdminDashboardModuleGetStatsUseCase();
    const result = await useCase.handle();
    return context.json(result);
  }
}

