import { UserModuleModel } from "../user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";

export class UserGetProfileUseCase {
  async handle(userId: string) {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "User not found." });
    }

    // Generate DiceBear avatar URL if no profile picture
    const avatarUrl = user.profilePicture || 
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=7F5AF0`;

    return {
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
    };
  }
}
