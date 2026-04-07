import type { Context } from "hono";
import { AdminDashboardModuleGetStatsUseCase } from "./use-cases/admin-dashboard-module-get-stats.usecase.ts";


export class AdminDashboardModuleController {
  async getStats(context: Context) {
    const period = context.req.query("period") || "30d";
    const useCase = new AdminDashboardModuleGetStatsUseCase();
    const result = await useCase.handle(period);
    return context.json(result);
  }
}

