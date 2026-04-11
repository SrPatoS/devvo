import type { Context } from "hono";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";
import { RabbitmqProvider } from "../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../queue-name.enum.ts";
import { UserChangePasswordUseCase } from "./use-cases/user-change-password.usecase.ts";
import { UserGetActivityStatsUseCase } from "./use-cases/user-get-activity-stats.usecase.ts";
import { UserGetProfileUseCase } from "./use-cases/user-get-profile.usecase.ts";
import { UserImpulseUseCase } from "./use-cases/user-impulse.usecase.ts";
import { UserModuleCreateUseCase } from "./use-cases/user-module-create.usecase.ts";
import { UserRequestAccountDeletionUseCase } from "./use-cases/user-request-account-deletion.usecase.ts";
import { UserUnitHistoryUseCase } from "./use-cases/user-unit-history.usecase.ts";
import { UserUpdateOnboardingPreferencesUseCase } from "./use-cases/user-update-onboarding-preferences.usecase.ts";
import { UserUpdateProfileUseCase } from "./use-cases/user-update-profile.usecase.ts";
import { UserUpdatePushTokenUseCase } from "./use-cases/user-update-push-token.usecase.ts";
import { UserDeductHeartUseCase } from "./use-cases/user-deduct-heart.usecase.ts";
import { UserGetGlobalRankingUseCase } from "./use-cases/user-get-global-ranking.usecase.ts";

export class UserModuleController {
  async updatePushToken(context: Context) {
    const user = context.get("user");
    const { pushToken } = await context.req.json();
    const useCase = new UserUpdatePushTokenUseCase();
    const result = await useCase.handle(user.id, pushToken);
    return context.json(result);
  }

  async create(context: Context) {
    const useCase = new UserModuleCreateUseCase();
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = await useCase.handle(
      body,
      ip,
      context.req.header("user-agent") || "unknown"
    );
    return context.json(result);
  }

  async getProfile(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserGetProfileUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }

  async updateProfile(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const useCase = new UserUpdateProfileUseCase();
    const result = await useCase.handle(userId, body);
    return context.json({ success: true, data: result });
  }

  async getActivityStats(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserGetActivityStatsUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }

  async changePassword(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const useCase = new UserChangePasswordUseCase();
    try {
      const result = await useCase.handle(
        userId,
        body.currentPassword,
        body.newPassword
      );
      return context.json(result);
    } catch (error: any) {
      return context.json({ success: false, message: error.message }, 400);
    }
  }

  async requestAccountDeletion(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserRequestAccountDeletionUseCase();
    try {
      const result = await useCase.handle(userId);
      return context.json({ success: true, data: result });
    } catch (error: any) {
      return context.json({ success: false, message: error.message }, 400);
    }
  }
  async getHistory(context: Context) {
    const userId = context.get("userId") as string;
    const page = Number(context.req.query("page")) || 1;
    const limit = Number(context.req.query("limit")) || 10;

    const useCase = new UserUnitHistoryUseCase();
    const result = await useCase.handle(userId, page, limit);

    return context.json({ success: true, ...result });
  }

  async updateOnboardingPreferences(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const useCase = new UserUpdateOnboardingPreferencesUseCase();
    const result = await useCase.handle(userId, body);
    return context.json(result);
  }

  async pushToken(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    await RabbitmqProvider.addQueue(QueueName.USER_UPDATE_PUSH_TOKEN, {
      userId,
      token: body.pushToken,
    });
    return context.json({
      success: true,
      message: "Push token update queued successfully",
    });
  }

  async readImpulse(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserImpulseUseCase();
    const result = await useCase.handle(userId);
    return context.json(result);
  }

  async deductHeart(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserDeductHeartUseCase();
    const result = await useCase.handle(userId);
    return context.json(result);
  }

  async getGlobalRanking(context: Context) {
    const userId = context.get("userId") as string;
    const useCase = new UserGetGlobalRankingUseCase();
    const result = await useCase.handle(userId);
    return context.json({ success: true, data: result });
  }
}
