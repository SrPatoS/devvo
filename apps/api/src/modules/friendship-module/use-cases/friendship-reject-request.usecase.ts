import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { BadRequestError, NotFoundError } from "../../../application/error/application.error.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";

export class FriendshipRejectRequestUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string, friendshipId: string): Promise<ApiResponse> {
    const friendship = await FriendshipModuleModel.findById(friendshipId);

    if (!friendship) {
      throw new NotFoundError({ message: "Solicitação não encontrada." });
    }

    // Only the receiver can reject
    if (friendship.friendId !== userId) {
      throw new BadRequestError({ message: "Você não pode rejeitar esta solicitação." });
    }

    if (friendship.status !== FriendshipStatus.PENDING) {
      throw new BadRequestError({ message: "Esta solicitação não está pendente." });
    }

    // Reject the friendship
    friendship.status = FriendshipStatus.REJECTED;
    friendship.respondedAt = new Date();
    await friendship.save();

    // Invalidate cache
    await this.invalidateCache(friendship.userId, friendship.friendId);

    return { success: true, message: "Solicitação rejeitada." };
  }

  private async invalidateCache(userId: string, friendId: string) {
    try {
      await this.friendshipModuleCache.delete(`list:${userId}`);
      await this.friendshipModuleCache.delete(`list:${friendId}`);
      await this.friendshipModuleCache.delete(`pending:${friendId}`);
    } catch (error) {
      console.error("Error invalidating friendship cache:", error);
    }
  }
}
