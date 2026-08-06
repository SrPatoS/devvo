import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { BadRequestError, NotFoundError } from "../../../application/error/application.error.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";

export class FriendshipRemoveUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string, friendId: string): Promise<ApiResponse> {
    const friendship = await FriendshipModuleModel.findOne({
      $or: [
        { userId, friendId },
        { userId: friendId, friendId: userId },
      ],
    });

    if (!friendship) {
      throw new NotFoundError({ message: "Amizade não encontrada." });
    }

    // Check if it's actually an accepted friendship
    if (friendship.status !== FriendshipStatus.ACCEPTED) {
      throw new BadRequestError({ message: "Vocês não são amigos." });
    }

    // Delete the friendship
    await FriendshipModuleModel.findByIdAndDelete(friendship._id);

    // Invalidate cache
    await this.invalidateCache(friendship.userId, friendship.friendId);

    return { success: true, message: "Amigo removido com sucesso." };
  }

  private async invalidateCache(userId: string, friendId: string) {
    try {
      await this.friendshipModuleCache.delete(`list:${userId}`);
      await this.friendshipModuleCache.delete(`list:${friendId}`);
      await this.friendshipModuleCache.delete(`ranking:${userId}`);
      await this.friendshipModuleCache.delete(`ranking:${friendId}`);
    } catch (error) {
      console.error("Error invalidating friendship cache:", error);
    }
  }
}
