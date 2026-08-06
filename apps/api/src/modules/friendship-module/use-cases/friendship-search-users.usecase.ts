import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";

export class FriendshipSearchUsersUseCase {
  async handle(userId: string, query: string): Promise<ApiResponse> {
    // Search for users by name or username
    const users = await UserModuleModel.find({
      $and: [
        { _id: { $ne: userId } }, // Exclude self
        { isActive: true },
        {
          $or: [
            { name: { $regex: query, $options: "i" } },
            { username: { $regex: query, $options: "i" } },
          ],
        },
      ],
    })
      .select("_id name username profilePicture level xp levelTitle leagueTitle")
      .limit(20)
      .lean();

    // Get friendship status for each user
    const userIds = users.map((u) => u._id.toString());
    const friendships = await FriendshipModuleModel.find({
      $or: [
        { userId, friendId: { $in: userIds } },
        { userId: { $in: userIds }, friendId: userId },
      ],
    }).lean();

    const result = users.map((user) => {
      const friendship = friendships.find(
        (f) =>
          (f.userId === userId && f.friendId === user._id.toString()) ||
          (f.friendId === userId && f.userId === user._id.toString())
      );

      let friendshipStatus = "none";
      let canSendRequest = true;
      let isPending = false;
      let isRequester = false;

      if (friendship) {
        if (friendship.status === FriendshipStatus.ACCEPTED) {
          friendshipStatus = "friends";
          canSendRequest = false;
        } else if (friendship.status === FriendshipStatus.PENDING) {
          friendshipStatus = "pending";
          canSendRequest = false;
          isPending = true;
          isRequester = friendship.userId === userId;
        }
      }

      return {
        id: user._id.toString(),
        name: user.name,
        username: user.username || null,
        profilePicture: user.profilePicture ||
          `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`,
        level: user.level,
        xp: user.xp,
        levelTitle: user.levelTitle,
        leagueTitle: user.leagueTitle,
        friendshipStatus,
        canSendRequest,
        isPending,
        isRequester,
      };
    });

    return { success: true, data: result };
  }
}
