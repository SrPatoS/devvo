import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { LeagueBucketModuleCache } from "../league-bucket-module.cache.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { LeagueBucketModuleModel } from "../league-bucket-module.schema.ts";
import { UserLeagueModuleModel } from "../../user-league-module/user-league-module.schema.ts";

export class LeagueBucketGetLeaderboardUseCase {
  private readonly leagueBucketModuleCache: LeagueBucketModuleCache;

  constructor() {
    this.leagueBucketModuleCache = new LeagueBucketModuleCache();
  }

  async handle(userId: string): Promise<ApiResponse> {
    const cacheKey = userId;

    // Try to get from cache first
    const cachedData = await this.leagueBucketModuleCache.get(cacheKey);
    if (cachedData) {
      return { success: true, data: cachedData };
    }

    // If not in cache, fetch from database
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) {
      throw new BadRequestError({ message: "No active season found." });
    }

    const bucket = await LeagueBucketModuleModel.findOne({
      seasonId: activeSeason._id.toString(),
      "users.userId": userId,
    });

    if (!bucket) {
      return { success: true, data: null };
    }

    const sortedUsers = bucket.users.sort((a, b) => b.xp - a.xp);

    const userIndex = sortedUsers.findIndex((u) => u.userId === userId);
    const userRank = userIndex !== -1 ? userIndex + 1 : 0;

    const ranking = sortedUsers.map((u, index) => ({
      userId: u.userId,
      name: u.name,
      profilePicture: u.profilePicture,
      xp: u.xp,
      rank: index + 1,
    }));

    const user = await UserModuleModel.findById(userId);

    // Determine promotion/demotion zones
    const leagues = await UserLeagueModuleModel.find().sort({ order: 1 });
    const currentLeague = leagues.find((l) => l._id.toString() === bucket.leagueId);

    let promotionCutoff = 0;
    let demotionCutoff = 0;
    let nextLeague: any = null;
    let prevLeague: any = null;

    if (currentLeague) {
      nextLeague = leagues.find((l) => l.order === currentLeague.order + 1);
      prevLeague = leagues.find((l) => l.order === currentLeague.order - 1);

      if (nextLeague) {
        promotionCutoff = 5;
      }

      if (prevLeague && ranking.length > 10) {
        demotionCutoff = ranking.length - 5;
      }
    }

    const result = {
      league: user?.leagueTitle || "Unknown",
      seasonEndsAt: activeSeason.endDate,
      ranking: ranking,
      userRank: userRank,
      promotionCutoff,
      demotionCutoff,
      userTotalXp: user?.xp || 0,
      nextLeagueMinXp: nextLeague?.minXp,
      currentLeagueMaxXp: currentLeague?.maxXp,
    };

    // Store in cache with SHORT TTL (1 minute) - leaderboard changes frequently
    await this.leagueBucketModuleCache.set(cacheKey, result, CacheTTL.SHORT);

    return { success: true, data: result };
  }
}
