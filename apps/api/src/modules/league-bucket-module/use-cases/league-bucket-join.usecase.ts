import { LeagueBucketModuleModel } from "../league-bucket-module.schema.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { UserLeagueModuleModel } from "../../user-league-module/user-league-module.schema.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";

export class LeagueBucketJoinUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string) {
    // 1. Get Active Season
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) {
      // No active season, cannot join.
      // In a real scenario, we might want to trigger season creation or just return.
      return;
    }

    // 2. Check if user is already in a bucket for this season
    const existingBucket = await LeagueBucketModuleModel.findOne({
      seasonId: activeSeason._id.toString(),
      "users.userId": userId,
    });

    if (existingBucket) {
      return; // Already joined
    }

    // 3. Get User's current League Tier
    const user = await UserModuleModel.findById(userId);
    if (!user) return;

    let leagueId = user.leagueId;

    // If user has no league, assign to the lowest order league
    if (!leagueId) {
      const lowestLeague = await UserLeagueModuleModel.findOne().sort({
        order: 1,
      });
      if (lowestLeague) {
        leagueId = lowestLeague._id.toString();
        // Update user's league
        await UserModuleModel.updateOne(
          { _id: userId },
          { $set: { leagueId: leagueId, leagueTitle: lowestLeague.title } }
        );

        // Invalidate profile cache to ensure fresh data on next request
        try {
          await this.userModuleCache.delete(`profile:${userId}`);
        } catch (error) {
          console.error("Error invalidating profile cache:", error);
        }
      }
    }

    if (!leagueId) return; // Should not happen if seeds are run

    // 4. Find an open bucket for this League & Season
    // We want a bucket with < 30 users
    const bucketSize = 30;

    // First, try to find a bucket that has users (not empty) and has space
    let bucket = await LeagueBucketModuleModel.findOne({
      seasonId: activeSeason._id.toString(),
      leagueId: leagueId,
      $expr: {
        $and: [
          { $lt: [{ $size: "$users" }, bucketSize] },  // Less than 30 users
          { $gt: [{ $size: "$users" }, 0] }  // More than 0 users (not empty)
        ]
      },
    });

    // If no non-empty bucket found, try to find any bucket with space (including empty ones)
    if (!bucket) {
      bucket = await LeagueBucketModuleModel.findOne({
        seasonId: activeSeason._id.toString(),
        leagueId: leagueId,
        $expr: { $lt: [{ $size: "$users" }, bucketSize] },
      });
    }

    // Only create a new bucket if all existing buckets are full
    if (!bucket) {
      bucket = await LeagueBucketModuleModel.create({
        seasonId: activeSeason._id.toString(),
        leagueId: leagueId,
        users: [],
        isProcessed: false,
      });
    }

    // 5. Add user to bucket
    await LeagueBucketModuleModel.updateOne(
      { _id: bucket._id },
      {
        $push: {
          users: {
            userId: userId,
            xp: 0,
            rank: 0, // Will be updated on sort
            name: user.name,
            profilePicture: user.profilePicture,
          },
        },
      }
    );
  }
}
