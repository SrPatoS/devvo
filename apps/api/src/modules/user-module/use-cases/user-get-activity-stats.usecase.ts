import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";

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

    // If not in cache, fetch from database
    const now = new Date();
    
    // Get today's start and end
    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(now);
    todayEnd.setHours(23, 59, 59, 999);

    // Get this week's start (Monday)
    const weekStart = new Date(now);
    const dayOfWeek = weekStart.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Adjust to Monday
    weekStart.setDate(weekStart.getDate() + diff);
    weekStart.setHours(0, 0, 0, 0);

    // Daily XP
    const todayResults = await PracticeResultModuleModel.find({
      userId,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    const dailyXp = todayResults.reduce((sum, result) => sum + (result.xpEarned || 0), 0);
    const dailyGoal = 100; // Fixed goal for now

    // Daily Challenge - count completed practices today
    const completedPracticesToday = todayResults.filter(result => result.isCompleted).length;
    const dailyChallengeGoal = 3; // Goal: complete 3 practices per day

    // Weekly activity (last 7 days)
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

      const dayXp = dayResults.reduce((sum, result) => sum + (result.xpEarned || 0), 0);
      
      weeklyActivity.push({
        day: daysOfWeek[(dayStart.getDay())],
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

    // Store in cache with SHORT TTL (1 minute) - activity stats change throughout the day
    await this.userModuleCache.set(cacheKey, result, CacheTTL.SHORT);

    return result;
  }
}
