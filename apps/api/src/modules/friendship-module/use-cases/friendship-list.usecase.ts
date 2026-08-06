import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class FriendshipListUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string): Promise<ApiResponse> {
    const cacheKey = `list:${userId}`;

    // Try cache first
    const cached = await this.friendshipModuleCache.get(cacheKey);
    if (cached) return { success: true, data: cached };

    // Get all accepted friendships where user is either sender or receiver
    const friendships = await FriendshipModuleModel.find({
      $or: [
        { userId, status: FriendshipStatus.ACCEPTED },
        { friendId: userId, status: FriendshipStatus.ACCEPTED },
      ],
    }).lean();

    // Get friend IDs
    const friendIds = friendships.map((f) =>
      f.userId === userId ? f.friendId : f.userId
    );

    // Get friend details
    const friends = await UserModuleModel.find({
      _id: { $in: friendIds },
    }).select("_id name username profilePicture level xp levelTitle leagueTitle").lean();

    const result = friends.map((friend) => ({
      id: friend._id.toString(),
      name: friend.name,
      username: friend.username || null,
      profilePicture: friend.profilePicture ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(friend.name)}&backgroundColor=7F5AF0`,
      level: friend.level,
      xp: friend.xp,
      levelTitle: friend.levelTitle,
      leagueTitle: friend.leagueTitle,
    }));

    // Cache for 5 minutes
    await this.friendshipModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return { success: true, data: result };
  }
}
