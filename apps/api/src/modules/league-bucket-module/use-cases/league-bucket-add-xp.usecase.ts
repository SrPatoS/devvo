import { LeagueBucketModuleCache } from "../league-bucket-module.cache.ts";
import { LeagueBucketModuleModel } from "../league-bucket-module.schema.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";

export class LeagueBucketAddXpUseCase {
  private readonly leagueBucketModuleCache: LeagueBucketModuleCache;

  constructor() {
    this.leagueBucketModuleCache = new LeagueBucketModuleCache();
  }

  async handle(userId: string, xpEarned: number) {
    if (xpEarned <= 0) return;

    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) return;

    // Update user XP in the bucket
    await LeagueBucketModuleModel.updateOne(
      {
        seasonId: activeSeason._id.toString(),
        "users.userId": userId,
      },
      {
        $inc: { "users.$.xp": xpEarned },
      }
    );
    
    // Note: We are NOT re-sorting here to avoid performance hit on every XP gain.
    // Sorting can be done on read (get leaderboard) or periodically.

    // Invalidate leaderboard cache to ensure fresh data on next request
    try {
      await this.leagueBucketModuleCache.delete(userId);
    } catch (error) {
      console.error("Error invalidating leaderboard cache:", error);
    }
  }
}
