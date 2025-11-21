import { UserModuleModel } from "../user-module.schema.ts";
import { UserAchievementsModuleModel } from "../../user-achievements-module/user-achievements-module.schema.ts";

export class UserGenerateDataExportUseCase {
  async handle(userId: string): Promise<string> {
    const user = await UserModuleModel.findById(userId);
    const achievements = await UserAchievementsModuleModel.find({ userId });

    if (!user) {
      throw new Error("User not found");
    }

    const userData = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      username: user.username,
      bio: user.bio,
      level: user.level,
      xp: user.xp,
      stars: user.stars,
      leagueTitle: user.leagueTitle,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const achievementsData = achievements.map((a) => ({
      name: a.name,
      unlockedAt: a.date,
    }));

    const exportData = {
      user: userData,
      achievements: achievementsData,
    };

    return JSON.stringify(exportData, null, 2);
  }
}
