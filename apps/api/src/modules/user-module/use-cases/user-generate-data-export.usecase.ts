import { UserModuleModel } from "../user-module.schema.ts";
import { UserAchievementsModuleModel } from "../../user-achievements-module/user-achievements-module.schema.ts";

export class UserGenerateDataExportUseCase {
  async handle(userId: string): Promise<string> {
    const user = await UserModuleModel.findById(userId);
    const achievements = await UserAchievementsModuleModel.find({ userId });

    if (!user) {
      throw new Error("User not found");
    }

    const achievementsString = achievements
      .map((a) => `${a.achievementId} (${a.date.toISOString().split("T")[0]})`)
      .join("; ");

    const header =
      "id,name,email,username,bio,level,xp,stars,leagueTitle,createdAt,updatedAt,achievements";

    const row = [
      user._id.toString(),
      user.name,
      user.email,
      user.username || "",
      user.bio || "",
      user.level,
      user.xp,
      user.stars,
      user.leagueTitle || "",
      user.createdAt.toISOString(),
      user.updatedAt.toISOString(),
      achievementsString,
    ]
      .map((field) => `"${String(field).replace(/"/g, '""')}"`)
      .join(",");

    return `${header}\n${row}`;
  }
}
