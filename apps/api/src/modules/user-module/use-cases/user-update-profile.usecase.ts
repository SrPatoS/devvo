import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { LeagueBucketModuleCache } from "../../league-bucket-module/league-bucket-module.cache.ts";
import { LeagueBucketModuleModel } from "../../league-bucket-module/league-bucket-module.schema.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { StoreModuleModel } from "../../store-module/store-module.schema.ts";
import { UserLevelModuleModel } from "../../user-level-module/user-level-module.schema.ts";

export interface UpdateProfileData {
  name?: string;
  username?: string;
  bio?: string;
  interestedLanguages?: string[];
  dailyGoal?: number;
  difficultyLevel?: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  profilePicture?: string;
}

export class UserUpdateProfileUseCase {
  private readonly leagueBucketModuleCache: LeagueBucketModuleCache;

  constructor() {
    this.leagueBucketModuleCache = new LeagueBucketModuleCache();
  }

  async handle(
    userId: string,
    data: UpdateProfileData
  ): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "User not found." });
    }

    // Check if username is already taken by another user
    if (data.username && data.username !== user.username) {
      const existingUser = await UserModuleModel.findOne({
        username: data.username,
        _id: { $ne: userId },
      });

      if (existingUser) {
        throw new BadRequestError({
          message: "Esse nome de usuário já está sendo utilizado!",
        });
      }
    }

    // Track if name or profilePicture changed (for league bucket update)
    const nameChanged = data.name !== undefined && data.name !== user.name;
    const oldProfilePicture = user.profilePicture;

    // Update fields
    if (data.name !== undefined) user.name = data.name;
    if (data.username !== undefined) user.username = data.username;
    if (data.bio !== undefined) user.bio = data.bio;
    if (data.interestedLanguages !== undefined)
      user.interestedLanguages = data.interestedLanguages;
    if (data.dailyGoal !== undefined) user.dailyGoal = data.dailyGoal;
    if (data.difficultyLevel !== undefined) user.difficultyLevel = data.difficultyLevel;
    if (data.profilePicture !== undefined) user.profilePicture = data.profilePicture;

    await user.save();

    // Generate DiceBear avatar URL if no profile picture
    const avatarUrl =
      user.profilePicture ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`;

    const profilePictureChanged = avatarUrl !== oldProfilePicture;

    // Update name and/or profilePicture in league bucket if changed
    if (nameChanged || profilePictureChanged) {
      try {
        // Get active season
        const activeSeason = await LeagueSeasonModuleModel.findOne({
          isActive: true,
        });

        if (activeSeason) {
          // Update user data in their bucket
          await LeagueBucketModuleModel.updateOne(
            {
              seasonId: activeSeason._id.toString(),
              "users.userId": userId,
            },
            {
              $set: {
                "users.$.name": user.name,
                "users.$.profilePicture": avatarUrl,
              },
            }
          );
        }
      } catch (error) {
        console.error("Error updating user in league bucket:", error);
      }
    }

    // If name changed, invalidate league cache (for leaderboard)
    if (nameChanged) {
      try {
        await this.leagueBucketModuleCache.delete(userId);
      } catch (error) {
        console.error("Error invalidating league cache:", error);
      }
    }

    // NEW: Get current theme object for colors consistent with GetProfile
    let themeMetadata = null;
    if (user.currentTheme && user.currentTheme !== "default") {
      const themeItem = await StoreModuleModel.findById(user.currentTheme).lean();
      if (themeItem) {
        themeMetadata = themeItem.metadata;
      }
    }

    // Get next level requirements
    const nextLevel = await UserLevelModuleModel.findOne({ level: user.level + 1 });

    return {
      success: true,
      data: {
        id: user._id.toString(),
        name: user.name,
        username: user.username || null,
        email: user.email,
        bio: user.bio || null,
        interestedLanguages: user.interestedLanguages || [],
        dailyGoal: user.dailyGoal,
        difficultyLevel: user.difficultyLevel,
        profilePicture: avatarUrl,
        level: user.level,
        xp: user.xp,
        stars: user.stars,
        levelTitle: user.levelTitle,
        leagueTitle: user.leagueTitle,
        auth: user.auth,
        currentTheme: user.currentTheme || "default",
        themeMetadata: themeMetadata,
        points: user.points || 0,
        hearts: user.hearts ?? 0,
        maxHearts: user.maxHearts ?? 5,
        nextLevelXp: nextLevel ? nextLevel.xpRequired : null,
      },
    };
  }
}
