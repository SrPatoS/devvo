import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserGetActivityStatsUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string) {
    const cacheKey = `activity-stats:${userId}`;

    // Try to get from cache first
    const cachedData = await this.userModuleCache.get(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    // Get user's daily XP goal
    const user = await UserModuleModel.findById(userId);
    const dailyGoal = user?.dailyGoal || 100;

    const now = new Date();

    const dateQuery = QueryHelper.currentTodayRangeQuery();

    const weekStart = new Date(now);
    const dayOfWeek = weekStart.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    weekStart.setDate(weekStart.getDate() + diff);
    weekStart.setHours(0, 0, 0, 0);

    const todayResults = await PracticeResultModuleModel.find({
      userId,
      date: dateQuery,
    });

    const dailyXp = todayResults.reduce(
      (sum, result) => sum + (result.xpEarned || 0),
      0
    );

    const completedPracticesToday = todayResults.filter(
      (result) => result.isCompleted
    ).length;
    const dailyChallengeGoal = 3;  // Fixed goal for completed exercises

    const weeklyActivity = [];
    const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    for (let i = 0; i < 7; i++) {
      const dayStart = new Date(weekStart);
      dayStart.setDate(weekStart.getDate() + i);
      dayStart.setHours(0, 0, 0, 0);

      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const dayResults = await PracticeResultModuleModel.find({
        userId,
        date: { $gte: dayStart, $lte: dayEnd },
      });

      const dayXp = dayResults.reduce(
        (sum, result) => sum + (result.xpEarned || 0),
        0
      );

      weeklyActivity.push({
        day: daysOfWeek[dayStart.getDay()],
        xp: dayXp,
      });
    }

    const result = {
      dailyXp,
      dailyGoal,
      dailyChallenge: {
        completed: completedPracticesToday,
        goal: dailyChallengeGoal,
      },
      weeklyActivity,
    };

    await this.userModuleCache.set(cacheKey, result, CacheTTL.SHORT);

    return result;
  }
}
