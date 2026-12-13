import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { BadRequestError, NotFoundError } from "../../../application/error/application.error.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";

export class FriendshipAcceptRequestUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string, friendshipId: string): Promise<ApiResponse> {
    const friendship = await FriendshipModuleModel.findById(friendshipId);

    if (!friendship) {
      throw new NotFoundError({ message: "Solicitação não encontrada." });
    }

    // Only the receiver can accept
    if (friendship.friendId !== userId) {
      throw new BadRequestError({ message: "Você não pode aceitar esta solicitação." });
    }

    if (friendship.status !== FriendshipStatus.PENDING) {
      throw new BadRequestError({ message: "Esta solicitação não está pendente." });
    }

    // Accept the friendship
    friendship.status = FriendshipStatus.ACCEPTED;
    friendship.respondedAt = new Date();
    await friendship.save();

    // Invalidate cache
    await this.invalidateCache(friendship.userId, friendship.friendId);

    return { success: true, message: "Solicitação aceita com sucesso!" };
  }

  private async invalidateCache(userId: string, friendId: string) {
    try {
      await this.friendshipModuleCache.delete(`list:${userId}`);
      await this.friendshipModuleCache.delete(`list:${friendId}`);
      await this.friendshipModuleCache.delete(`pending:${friendId}`);
      await this.friendshipModuleCache.delete(`ranking:${userId}`);
      await this.friendshipModuleCache.delete(`ranking:${friendId}`);
    } catch (error) {
      console.error("Error invalidating friendship cache:", error);
    }
  }
}
