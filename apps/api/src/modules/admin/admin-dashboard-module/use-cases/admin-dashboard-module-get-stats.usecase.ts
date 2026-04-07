import { DateTime } from "luxon";
import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { CacheTTL } from "../../../../providers/dragonflydb/dragonflydb.base.ts";
import { LessonModuleModel } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeResultModuleModel } from "../../../practice-result-module/practice-result-module.schema.ts";
import { UnitModuleModel } from "../../../unit-module/unit-module.schema.ts";
import { UserModuleModel } from "../../../user-module/user-module.schema.ts";
import { AdminDashboardModuleCache } from "../admin-dashboard-module.cache.ts";

export type DashboardStats = {
  totalUsers: number;
  totalUnits: number;
  totalLessons: number;
  activitiesToday: number;
  usersGrowth: number;
  recordsBroken: number;
  dailyUsers: { day: string; count: number }[];
};

export class AdminDashboardModuleGetStatsUseCase {
  private cache = new AdminDashboardModuleCache();

  async handle(period: string = "30d"): Promise<ApiResponse<DashboardStats>> {
    const cacheKey = `stats:${period}`;
    const cachedStats = await this.cache.get<DashboardStats>(cacheKey);

    if (cachedStats) {
      return {
        success: true,
        message: "Estatísticas recuperadas do cache!",
        data: cachedStats,
      };
    }

    const now = DateTime.now();
    let daysToLoop = 30;
    let startDate: Date;

    switch (period) {
      case "24h":
        daysToLoop = 1;
        startDate = now.minus({ hours: 24 }).toJSDate();
        break;
      case "7d":
        daysToLoop = 7;
        startDate = now.minus({ days: 7 }).startOf("day").toJSDate();
        break;
      case "month":
        const startOfMonth = now.startOf("month");
        daysToLoop = Math.ceil(now.diff(startOfMonth, 'days').days) + 1;
        startDate = startOfMonth.toJSDate();
        break;
      case "30d":
      default:
        daysToLoop = 30;
        startDate = now.minus({ days: 30 }).startOf("day").toJSDate();
        break;
    }

    const todayStart = now.startOf("day").toJSDate();
    const startOfCurrentMonth = now.startOf("month").toJSDate();
    const startOfLastMonth = now
      .minus({ months: 1 })
      .startOf("month")
      .toJSDate();

    // Buscar dados básicos em paralelo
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

    const dailyUsersRaw = await UserModuleModel.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate },
          isActive: true,
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Preencher dias vazios para o gráfico não ficar quebrado
    const dailyUsers: { day: string; count: number }[] = [];
    for (let i = daysToLoop - 1; i >= 0; i--) {
      const d = now.minus({ days: i }).toFormat("yyyy-MM-dd");
      const found = dailyUsersRaw.find((item) => item._id === d);
      dailyUsers.push({
        day: d,
        count: found ? found.count : 0,
      });
    }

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
      dailyUsers,
    };

    await this.cache.set(cacheKey, stats, CacheTTL.SHORT);

    return {
      success: true,
      message: "Estatísticas recuperadas com sucesso!",
      data: stats,
    };
  }
}
