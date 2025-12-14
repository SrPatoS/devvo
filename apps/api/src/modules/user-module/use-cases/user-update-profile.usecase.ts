import { BadRequestError } from "../../../application/error/application.error.ts";
import { LeagueBucketModuleCache } from "../../league-bucket-module/league-bucket-module.cache.ts";
import { LeagueBucketModuleModel } from "../../league-bucket-module/league-bucket-module.schema.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";
import { UnitModuleCache } from "../../unit-module/unit-module.cache.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export interface UpdateProfileData {
  name?: string;
  username?: string;
  bio?: string;
  interestedLanguages?: string[];
  dailyGoal?: number;
  difficultyLevel?: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
}

export class UserUpdateProfileUseCase {
  private readonly userModuleCache: UserModuleCache;
  private readonly unitModuleCache: UnitModuleCache;
  private readonly leagueBucketModuleCache: LeagueBucketModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
    this.unitModuleCache = new UnitModuleCache();
    this.leagueBucketModuleCache = new LeagueBucketModuleCache();
  }

  async handle(userId: string, data: UpdateProfileData) {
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
              seasonId: activeSeason._id,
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

    // Invalidate profile cache to ensure fresh data on next request
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
    } catch (error) {
      console.error("Error invalidating profile cache:", error);
    }

    // If languages or difficulty were updated, invalidate unit cache too
    if (data.interestedLanguages !== undefined || data.difficultyLevel !== undefined) {
      try {
        await this.unitModuleCache.delete(userId);
      } catch (error) {
        console.error("Error invalidating unit cache:", error);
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

    // If dailyGoal changed, invalidate activity stats cache
    if (data.dailyGoal !== undefined) {
      try {
        await this.userModuleCache.delete(`activity-stats:${userId}`);
      } catch (error) {
        console.error("Error invalidating activity stats cache:", error);
      }
    }

    return {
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
    };
  }
}
