import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { BadRequestError, NotFoundError } from "../../../application/error/application.error.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";

export class FriendshipRemoveUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string, friendshipId: string) {
    const friendship = await FriendshipModuleModel.findById(friendshipId);

    if (!friendship) {
      throw new NotFoundError({ message: "Amizade não encontrada." });
    }

    // Can only remove if you're part of the friendship and it's accepted
    const isPartOfFriendship =
      friendship.userId === userId || friendship.friendId === userId;

    if (!isPartOfFriendship) {
      throw new BadRequestError({ message: "Você não pode remover esta amizade." });
    }

    if (friendship.status !== FriendshipStatus.ACCEPTED) {
      throw new BadRequestError({ message: "Esta não é uma amizade aceita." });
    }

    // Delete the friendship
    await FriendshipModuleModel.findByIdAndDelete(friendshipId);

    // Invalidate cache
    await this.invalidateCache(friendship.userId, friendship.friendId);

    return { message: "Amigo removido com sucesso." };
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
