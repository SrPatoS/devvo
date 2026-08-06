import type { Context } from "hono";
import { StoreModuleModel } from "./store-module.schema.ts";
import { PurchaseStoreItemUseCase } from "./use-cases/purchase-store-item.usecase.ts";
import { SetUserThemeUseCase } from "./use-cases/set-user-theme.usecase.ts";
import { UserInventoryModuleModel } from "./user-inventory-module.schema.ts";

export class StoreModuleController {
  async listItems(context: Context) {
    const items = await StoreModuleModel.find({ isActive: true });
    return context.json({ success: true, data: items });
  }

  async purchase(context: Context) {
    const userId = context.get("userId") as string;
    const { itemId } = await context.req.json();
    const useCase = new PurchaseStoreItemUseCase();
    
    const result = await useCase.handle(userId, itemId);
    return context.json(result);
  }

  async getInventory(context: Context) {
    const userId = context.get("userId") as string;
    
    const inventory = await UserInventoryModuleModel.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: "store",
          localField: "itemId",
          foreignField: "_id",
          as: "itemDetails",
        },
      },
      { $unwind: "$itemDetails" },
      {
        $project: {
          _id: 1,
          userId: 1,
          itemId: "$itemDetails",
          purchasedAt: 1,
          isActive: 1,
        },
      },
    ]);

    return context.json({ success: true, data: inventory });
  }

  async setTheme(context: Context) {
    const userId = context.get("userId") as string;
    const { themeId } = await context.req.json();
    const useCase = new SetUserThemeUseCase();
    
    const result = await useCase.handle(userId, themeId);
    return context.json({
      success: result.success,
      theme: result.data?.theme,
    });
  }
}
