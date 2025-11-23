import { UserModuleModel } from "../user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { UnitModuleCache } from "../../unit-module/unit-module.cache.ts";

export interface UpdateProfileData {
  name?: string;
  username?: string;
  bio?: string;
  interestedLanguages?: string[];
}

export class UserUpdateProfileUseCase {
  private readonly userModuleCache: UserModuleCache;
  private readonly unitModuleCache: UnitModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
    this.unitModuleCache = new UnitModuleCache();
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
        throw new BadRequestError({ message: "Username already taken." });
      }
    }

    // Update fields
    if (data.name !== undefined) user.name = data.name;
    if (data.username !== undefined) user.username = data.username;
    if (data.bio !== undefined) user.bio = data.bio;
    if (data.interestedLanguages !== undefined) user.interestedLanguages = data.interestedLanguages;

    await user.save();

    // Invalidate profile cache to ensure fresh data on next request
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
    } catch (error) {
      console.error("Error invalidating profile cache:", error);
    }

    // If languages were updated, invalidate unit cache too
    if (data.interestedLanguages !== undefined) {
      try {
        await this.unitModuleCache.delete(userId);
      } catch (error) {
        console.error("Error invalidating unit cache:", error);
      }
    }

    // Generate DiceBear avatar URL if no profile picture
    const avatarUrl = user.profilePicture ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`;

    return {
      id: user._id.toString(),
      name: user.name,
      username: user.username || null,
      email: user.email,
      bio: user.bio || null,
      interestedLanguages: user.interestedLanguages || [],
      profilePicture: avatarUrl,
      level: user.level,
      xp: user.xp,
      stars: user.stars,
      levelTitle: user.levelTitle,
      leagueTitle: user.leagueTitle,
    };
  }
}
