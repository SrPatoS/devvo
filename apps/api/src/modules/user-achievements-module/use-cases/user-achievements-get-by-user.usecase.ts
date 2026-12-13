import type { ApiResponse } from "../../../application/api/application.api.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";
import { UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";

export class UserAchievementsGetByUserUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;

  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
  }

  async handle(userId: string): Promise<ApiResponse> {
    const cacheKey = `user_earned_${userId}`;

    // Try to get from cache first
    const cachedData = await this.userAchievementsModuleCache.get(cacheKey);
    if (cachedData) return { success: true, data: cachedData };

    // Join earned achievements with their global definitions
    const achievements = await UserAchievementsModuleModel.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: "achievement",
          localField: "achievementId",
          foreignField: "_id",
          as: "details",
        },
      },
      { $unwind: "$details" },
      { $sort: { date: -1 } },
    ]).exec();

    const result = achievements.map((a) => ({
      id: a._id.toString(),
      name: a.details.title,
      description: a.details.description,
      icon: a.details.icon,
      tier: a.details.tier,
      category: a.details.category,
      date: a.date,
      unlocked: true,
    }));

    // Store in cache
    await this.userAchievementsModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return { success: true, data: result };
  }
}
