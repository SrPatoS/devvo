import { UserModuleModel } from "../user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";

export interface UpdateProfileData {
  name?: string;
  username?: string;
  bio?: string;
}

export class UserUpdateProfileUseCase {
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

    await user.save();

    // Generate DiceBear avatar URL if no profile picture
    const avatarUrl = user.profilePicture || 
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`;

    return {
      id: user._id.toString(),
      name: user.name,
      username: user.username || null,
      email: user.email,
      bio: user.bio || null,
      profilePicture: avatarUrl,
      level: user.level,
      xp: user.xp,
      stars: user.stars,
      levelTitle: user.levelTitle,
      leagueTitle: user.leagueTitle,
    };
  }
}
