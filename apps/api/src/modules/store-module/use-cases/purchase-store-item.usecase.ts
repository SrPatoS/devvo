import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { CreateTransactionUseCase } from "../../transaction-module/use-cases/create-transaction.usecase.ts";
import { TransactionType } from "../../transaction-module/transaction-module.schema.ts";
import { StoreModuleModel, StoreItemType } from "../store-module.schema.ts";
import { UserInventoryModuleModel } from "../user-inventory-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";

export class PurchaseStoreItemUseCase {
  private readonly createTransactionUseCase: CreateTransactionUseCase;

  constructor() {
    this.createTransactionUseCase = new CreateTransactionUseCase();
  }

  async handle(userId: string, itemId: string): Promise<ApiResponse> {
    const item = await StoreModuleModel.findById(itemId);

    if (!item || !item.isActive) {
      throw new BadRequestError({ message: "Item não encontrado ou indisponível." });
    }

    // Check if user already has this item (if it's a theme or non-stackable)
    if (item.type === StoreItemType.THEME) {
      const existingPurchase = await UserInventoryModuleModel.findOne({
        userId,
        itemId,
      });

      if (existingPurchase) {
        throw new BadRequestError({ message: "Você já possui este tema!" });
      }
    }

    // Special logic for hearts refill
    if (item.type === StoreItemType.CONSUMABLE && item.metadata?.effect === "REFILL_HEARTS") {
      const user = await UserModuleModel.findById(userId);
      if (user && user.hearts >= user.maxHearts) {
        throw new BadRequestError({ message: "Seus corações já estão cheios!" });
      }
    }

    // Execute transaction (this will check balance and update user points)
    await this.createTransactionUseCase.handle(userId, {
      amount: item.price,
      type: TransactionType.SPENT,
      reason: `Compra: ${item.title}`,
      metadata: { itemId: item._id, itemType: item.type },
    });

    // Side effects for consumables
    if (item.type === StoreItemType.CONSUMABLE && item.metadata?.effect === "REFILL_HEARTS") {
      await UserModuleModel.updateOne(
        { _id: userId },
        { $set: { hearts: 5 } } // Assuming 5 is max hearts
      );
      
      // For instant refills, we might not want to clog the inventory, 
      // but let's keep it for history (maybe mark as used immediately)
    }

    // Add to inventory
    const purchase = await UserInventoryModuleModel.create({
      userId,
      itemId,
      purchasedAt: new Date(),
      isActive: item.type !== StoreItemType.CONSUMABLE, // Consumables are "used" or stackable
    });

    return {
      success: true,
      message: `${item.title} adquirido com sucesso!`,
      data: purchase,
    };
  }
}
