import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { UnitModuleCache } from "../../unit-module/unit-module.cache.ts";
import { UserLevelModuleModel } from "../../user-level-module/user-level-module.schema.ts";

export interface OnboardingPreferencesData {
  difficultyLevel: string;
  interestedLanguages: string[];
}

export class UserUpdateOnboardingPreferencesUseCase {
  private readonly userModuleCache: UserModuleCache;
  private readonly unitModuleCache: UnitModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
    this.unitModuleCache = new UnitModuleCache();
  }

  async handle(
    userId: string,
    data: OnboardingPreferencesData
  ): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "User not found." });
    }

    // Get level 1 data if user doesn't have it
    if (!user.levelId) {
      const level1 = await UserLevelModuleModel.findOne({ level: 1 }).lean();

      if (level1) {
        user.levelId = level1._id.toString();
        user.levelTitle = level1.title;
      }
    }

    // Update preferences
    user.difficultyLevel = data.difficultyLevel as "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
    user.interestedLanguages = data.interestedLanguages;

    await user.save();

    // Invalidate caches
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
      await this.unitModuleCache.delete(userId);
    } catch (error) {
      console.error("Error invalidating caches:", error);
    }

    return {
      success: true,
      message: "Preferences updated successfully",
    };
  }
}
