import type { Context } from "hono";
import { FriendshipSendRequestUseCase } from "./use-cases/friendship-send-request.usecase.ts";
import { FriendshipAcceptRequestUseCase } from "./use-cases/friendship-accept-request.usecase.ts";
import { FriendshipRejectRequestUseCase } from "./use-cases/friendship-reject-request.usecase.ts";
import { FriendshipListUseCase } from "./use-cases/friendship-list.usecase.ts";
import { FriendshipPendingListUseCase } from "./use-cases/friendship-pending-list.usecase.ts";
import { FriendshipSearchUsersUseCase } from "./use-cases/friendship-search-users.usecase.ts";
import { FriendshipRankingUseCase } from "./use-cases/friendship-ranking.usecase.ts";
import { FriendshipGetFriendProfileUseCase } from "./use-cases/friendship-get-friend-profile.usecase.ts";
import { FriendshipRemoveUseCase } from "./use-cases/friendship-remove.usecase.ts";

export class FriendshipModuleController {
  async sendRequest(context: Context) {
    const userId = context.get("userId") as string;
    const { friendId } = await context.req.json();
    const useCase = new FriendshipSendRequestUseCase();
    const result = await useCase.handle(userId, friendId);
    return context.json({ success: true, message: result.message });
  }

  async acceptRequest(context: Context) {
    const userId = context.get("userId") as string;
    const friendshipId = context.req.param("id") ?? "";
    const useCase = new FriendshipAcceptRequestUseCase();
    const result = await useCase.handle(userId, friendshipId);
    return context.json({ success: true, message: result.message });
  }

  async rejectRequest(context: Context) {
    const userId = context.get("userId") as string;
    const friendshipId = context.req.param("id") ?? "";
    const useCase = new FriendshipRejectRequestUseCase();
    const result = await useCase.handle(userId, friendshipId);
    return context.json({ success: true, message: result.message });
  }

  async list(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new FriendshipListUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }

  async pendingList(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new FriendshipPendingListUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }

  async search(context: Context) {
    const userId = context.get("userId") as string;
    const query = context.req.query("query") || "";
    const useCase = new FriendshipSearchUsersUseCase();
    const result = await useCase.handle(userId, query);
    return context.json({ success: true, data: result });
  }

  async ranking(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new FriendshipRankingUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }

  async getFriendProfile(context: Context) {
    const userId = context.get("userId") as string;
    const friendId = context.req.param("friendId") ?? "";
    const useCase = new FriendshipGetFriendProfileUseCase();
    const result = await useCase.handle(userId, friendId);
    return context.json({ success: true, data: result });
  }

  async remove(context: Context) {
    const userId = context.get("userId") as string;
    const friendId = context.req.param("friendId") ?? "";
    const useCase = new FriendshipRemoveUseCase();
    const result = await useCase.handle(userId, friendId);
    return context.json({ success: true, message: result.message });
  }
}
