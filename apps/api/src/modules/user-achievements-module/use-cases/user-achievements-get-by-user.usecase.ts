import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";
import { UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";

export class UserAchievementsGetByUserUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;

  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
  }

  async handle(userId: string) {
    const cacheKey = userId;

    // Try to get from cache first
    const cachedData = await this.userAchievementsModuleCache.get(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    // If not in cache, fetch from database
    const achievements = await UserAchievementsModuleModel.find({
      userId,
    }).sort({ date: -1 });

    const result = achievements.map((achievement) => ({
      id: achievement._id.toString(),
      name: achievement.name,
      icon: achievement.icon,
      date: achievement.date,
      unlocked: true,
    }));

    // Store in cache with MEDIUM TTL (5 minutes) - new achievements added occasionally
    await this.userAchievementsModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return result;
  }
}
