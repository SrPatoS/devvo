import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { UserLevelModuleModel } from "../../user-level-module/user-level-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { StoreModuleModel } from "../../store-module/store-module.schema.ts";

export class UserGetProfileUseCase {
  constructor() {}

  async handle(userId: string): Promise<ApiResponse> {
    // If not in cache, fetch from database
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "User not found." });
    }

    // Generate DiceBear avatar URL if no profile picture
    const avatarUrl = user.profilePicture ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`;

    // Get next level requirements
    const nextLevel = await UserLevelModuleModel.findOne({ level: user.level + 1 });

    // NEW: Get current theme object for colors
    let themeMetadata = null;
    if (user.currentTheme && user.currentTheme !== "default") {
      const themeItem = await StoreModuleModel.findById(user.currentTheme).lean();
      if (themeItem) {
        themeMetadata = themeItem.metadata;
      }
    }

    const result = {
      id: user._id.toString(),
      name: user.name,
      username: user.username,
      email: user.email,
      bio: user.bio,
      profilePicture: avatarUrl,
      level: user.level,
      xp: user.xp,
      stars: user.stars,
      levelTitle: user.levelTitle,
      leagueTitle: user.leagueTitle,
      auth: user.auth,
      interestedLanguages: user.interestedLanguages || [],
      difficultyLevel: user.difficultyLevel,
      dailyGoal: user.dailyGoal,
      points: user.points || 0,
      hearts: user.hearts ?? 5,
      maxHearts: user.maxHearts ?? 5,
      currentTheme: user.currentTheme || "default",
      themeMetadata: themeMetadata, // SEND THE COLORS!
      nextLevelXp: nextLevel ? nextLevel.xpRequired : null
    };

    return { success: true, data: result };
  }
}
