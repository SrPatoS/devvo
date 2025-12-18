import { DateTime } from "luxon";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { LessonModuleModel } from "../../../modules/lesson-module/lesson-module.schema.ts";
import { PracticeResultModuleModel } from "../../../modules/practice-result-module/practice-result-module.schema.ts";
import { UnitModuleModel } from "../../../modules/unit-module/unit-module.schema.ts";
import { UserModuleModel } from "../../../modules/user-module/user-module.schema.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { AdminDashboardModuleCache } from "../admin-dashboard-module.cache.ts";

export type DashboardStats = {
  totalUsers: number;
  totalUnits: number;
  totalLessons: number;
  activitiesToday: number;
  usersGrowth: number;
  recordsBroken: number;
};

export class AdminDashboardModuleGetStatsUseCase {
  private cache = new AdminDashboardModuleCache();

  async handle(): Promise<ApiResponse<DashboardStats>> {
    const cachedStats = await this.cache.get<DashboardStats>("stats");

    if (cachedStats) {
      return {
        success: true,
        message: "Estatísticas recuperadas do cache!",
        data: cachedStats,
      };
    }

    const now = DateTime.now();
    const todayStart = now.startOf("day").toJSDate();
    const startOfCurrentMonth = now.startOf("month").toJSDate();
    const startOfLastMonth = now
      .minus({ months: 1 })
      .startOf("month")
      .toJSDate();

    const [
      totalUsers,
      totalUnits,
      totalLessons,
      activitiesToday,
      currentMonthNewUsers,
      lastMonthNewUsers,
    ] = await Promise.all([
      UserModuleModel.countDocuments({ isActive: true }),
      UnitModuleModel.countDocuments({ isActive: true }),
      LessonModuleModel.countDocuments({ isActive: true }),
      PracticeResultModuleModel.countDocuments({ date: { $gte: todayStart } }),
      UserModuleModel.countDocuments({
        createdAt: { $gte: startOfCurrentMonth },
        isActive: true,
      }),
      UserModuleModel.countDocuments({
        createdAt: { $gte: startOfLastMonth, $lt: startOfCurrentMonth },
        isActive: true,
      }),
    ]);

    let usersGrowth = 0;
    if (lastMonthNewUsers > 0) {
      usersGrowth = Number(
        (
          ((currentMonthNewUsers - lastMonthNewUsers) / lastMonthNewUsers) *
          100
        ).toFixed(1)
      );
    } else if (currentMonthNewUsers > 0) {
      usersGrowth = 100;
    }

    const stats: DashboardStats = {
      totalUsers,
      totalUnits,
      totalLessons,
      activitiesToday,
      usersGrowth,
      recordsBroken: 0,
    };

    await this.cache.set("stats", stats, CacheTTL.SHORT);

    return {
      success: true,
      message: "Estatísticas recuperadas com sucesso!",
      data: stats,
    };
  }
}
