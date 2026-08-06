import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class FriendshipRankingUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string): Promise<ApiResponse> {
    const cacheKey = `ranking:${userId}`;

    // Try cache first
    const cached = await this.friendshipModuleCache.get(cacheKey);
    if (cached) return { success: true, data: cached };

    // Get all accepted friendships
    const friendships = await FriendshipModuleModel.find({
      $or: [
        { userId, status: FriendshipStatus.ACCEPTED },
        { friendId: userId, status: FriendshipStatus.ACCEPTED },
      ],
    }).lean();

    // Get friend IDs + current user
    const friendIds = friendships.map((f) =>
      f.userId === userId ? f.friendId : f.userId
    );
    const allUserIds = [userId, ...friendIds];

    // Get user details sorted by XP
    const users = await UserModuleModel.find({
      _id: { $in: allUserIds },
    })
      .select("_id name username profilePicture level xp stars levelTitle leagueTitle")
      .sort({ xp: -1 })
      .lean();

    const result = users.map((user, index) => ({
      rank: index + 1,
      id: user._id.toString(),
      name: user.name,
      username: user.username || null,
      profilePicture: user.profilePicture ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`,
      level: user.level,
      xp: user.xp,
      stars: user.stars,
      levelTitle: user.levelTitle,
      leagueTitle: user.leagueTitle,
      isCurrentUser: user._id.toString() === userId,
    }));

    // Cache for 5 minutes
    await this.friendshipModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return { success: true, data: result };
  }
}
