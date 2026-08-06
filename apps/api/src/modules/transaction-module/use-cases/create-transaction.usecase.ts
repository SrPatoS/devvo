import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import {
  type TransactionCreateValidation,
} from "../transaction-module.validation.ts";
import {
  TransactionModuleModel,
  TransactionType,
} from "../transaction-module.schema.ts";

export class CreateTransactionUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string, data: TransactionCreateValidation): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "Usuário não encontrado." });
    }

    if (data.type === TransactionType.SPENT && user.points < data.amount) {
      throw new BadRequestError({ message: "Saldo de Bits insuficiente!" });
    }

    // Update user points
    if (data.type === TransactionType.EARNED) {
      user.points += data.amount;
    } else {
      user.points -= data.amount;
    }

    await user.save();

    // Create transaction record
    const transaction = await TransactionModuleModel.create({
      userId,
      amount: data.amount,
      type: data.type,
      reason: data.reason,
      metadata: data.metadata || {},
    });

    // Invalidate profile cache
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
    } catch (error) {
      console.error("Error invalidating profile cache:", error);
    }

    return {
      success: true,
      data: {
        transactionId: transaction._id,
        newBalance: user.points,
      },
    };
  }
}
