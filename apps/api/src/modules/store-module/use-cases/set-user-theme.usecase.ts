import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { UserInventoryModuleModel } from "../user-inventory-module.schema.ts";
import { StoreModuleModel, StoreItemType } from "../store-module.schema.ts";

export class SetUserThemeUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string, themeId: string): Promise<ApiResponse> {
    // If it's the "default" theme, allow it anytime
    if (themeId === "default") {
      await UserModuleModel.updateOne({ _id: userId }, { $set: { currentTheme: "default" } });
      await this.userModuleCache.delete(`profile:${userId}`);
      return { success: true, data: { theme: "default" } };
    }

    // Verify item exists and is a theme
    const item = await StoreModuleModel.findById(themeId);
    if (!item || item.type !== StoreItemType.THEME) {
      throw new BadRequestError({ message: "Tema inválido." });
    }

    // Verify user owns the theme
    const ownership = await UserInventoryModuleModel.findOne({ userId, itemId: themeId });
    if (!ownership) {
      throw new BadRequestError({ message: "Você não possui este tema!" });
    }

    // Update user's current theme
    await UserModuleModel.updateOne(
      { _id: userId },
      { $set: { currentTheme: themeId } }
    );

    // Invalidate cache
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
    } catch (error) {
       console.error("Error invalidating profile cache:", error);
    }

    return { success: true, data: { theme: item.title } };
  }
}
