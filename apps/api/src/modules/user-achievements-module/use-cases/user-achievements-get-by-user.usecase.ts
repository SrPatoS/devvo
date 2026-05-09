import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";
import { UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";
import { AchievementModuleModel } from "../../achievement-module/achievement-module.schema.ts";

export class UserAchievementsGetByUserUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;

  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
  }

  async handle(userId: string) {
    const cacheKey = `user_earned_${userId}`;

    // Try to get from cache first
    const cachedData = await this.userAchievementsModuleCache.get(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    // Get all active achievements
    const allAchievements = await AchievementModuleModel.find({ isActive: true }).sort({ tier: 1 }).lean();
    
    // Get user's earned achievements
    const earnedAchievements = await UserAchievementsModuleModel.find({ userId }).lean();
    const earnedIds = new Set(earnedAchievements.map(ea => ea.achievementId.toString()));
    const earnedMap = new Map(earnedAchievements.map(ea => [ea.achievementId.toString(), ea.date]));

    const result = allAchievements.map((a) => {
      const isUnlocked = earnedIds.has(a._id.toString());
      return {
        id: a._id.toString(),
        name: a.title,
        description: a.description,
        icon: a.icon,
        tier: a.tier,
        category: a.category,
        date: isUnlocked ? earnedMap.get(a._id.toString()) : null,
        unlocked: isUnlocked,
      };
    });

    // Store in cache
    await this.userAchievementsModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return result;
  }
}
