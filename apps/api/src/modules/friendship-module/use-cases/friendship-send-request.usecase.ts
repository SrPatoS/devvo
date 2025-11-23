import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { FriendshipModuleCache } from "../friendship-module.cache.ts";

export class FriendshipSendRequestUseCase {
  private readonly friendshipModuleCache: FriendshipModuleCache;

  constructor() {
    this.friendshipModuleCache = new FriendshipModuleCache();
  }

  async handle(userId: string, friendId: string) {
    // Can't send request to yourself
    if (userId === friendId) {
      throw new BadRequestError({ message: "Você não pode adicionar a si mesmo." });
    }

    // Check if friend exists
    const friend = await UserModuleModel.findById(friendId);
    if (!friend) {
      throw new BadRequestError({ message: "Usuário não encontrado." });
    }

    // Check if friendship already exists (in either direction)
    const existingFriendship = await FriendshipModuleModel.findOne({
      $or: [
        { userId, friendId },
        { userId: friendId, friendId: userId },
      ],
    });

    if (existingFriendship) {
      if (existingFriendship.status === FriendshipStatus.PENDING) {
        throw new BadRequestError({ message: "Já existe uma solicitação pendente." });
      }
      if (existingFriendship.status === FriendshipStatus.ACCEPTED) {
        throw new BadRequestError({ message: "Vocês já são amigos." });
      }
      // If rejected, allow new request
      if (existingFriendship.status === FriendshipStatus.REJECTED) {
        // Update existing to pending again
        existingFriendship.status = FriendshipStatus.PENDING;
        existingFriendship.userId = userId;
        existingFriendship.friendId = friendId;
        existingFriendship.requestedAt = new Date();
        existingFriendship.respondedAt = undefined;
        await existingFriendship.save();

        // Invalidate cache
        await this.invalidateCache(userId, friendId);

        return { message: "Solicitação enviada com sucesso!" };
      }
    }

    // Create new friendship request
    await FriendshipModuleModel.create({
      userId,
      friendId,
      status: FriendshipStatus.PENDING,
      requestedAt: new Date(),
    });

    // Invalidate cache
    await this.invalidateCache(userId, friendId);

    return { message: "Solicitação enviada com sucesso!" };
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
