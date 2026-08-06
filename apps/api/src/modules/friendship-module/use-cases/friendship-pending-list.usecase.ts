import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class FriendshipPendingListUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string): Promise<ApiResponse> {
    const cacheKey = `pending:${userId}`;

    // Try cache first
    const cached = await this.friendshipModuleCache.get(cacheKey);
    if (cached) return { success: true, data: cached };

    // Get pending requests where current user is the receiver
    const pendingRequests = await FriendshipModuleModel.find({
      friendId: userId,
      status: FriendshipStatus.PENDING,
    }).sort({ requestedAt: -1 }).lean();

    // Get requester details
    const requesterIds = pendingRequests.map((r) => r.userId);
    const requesters = await UserModuleModel.find({
      _id: { $in: requesterIds },
    }).select("_id name username profilePicture level xp levelTitle").lean();

    const result = pendingRequests.map((request) => {
      const requester = requesters.find((r) => r._id.toString() === request.userId);
      return {
        id: request._id.toString(),
        requesterId: request.userId,
        requesterName: requester?.name || "Unknown",
        requesterUsername: requester?.username || null,
        requesterProfilePicture: requester?.profilePicture ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(requester?.name || "U")}&backgroundColor=7F5AF0`,
        requesterLevel: requester?.level || 1,
        requesterXp: requester?.xp || 0,
        requesterLevelTitle: requester?.levelTitle || null,
        requestedAt: request.requestedAt,
      };
    });

    // Cache for 2 minutes (short because it's dynamic)
    await this.friendshipModuleCache.set(cacheKey, result, CacheTTL.SHORT);

    return { success: true, data: result };
  }
}
