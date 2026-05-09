import { AchievementModuleModel } from "../achievement-module.schema.ts";
import { UserAchievementsModuleModel } from "../../user-achievements-module/user-achievements-module.schema.ts";

export class AchievementModuleReadUseCase {
  async handle(userId: string) {
    const [allAchievements, userEarned] = await Promise.all([
      AchievementModuleModel.find({ isActive: true }).sort({ tier: 1 }).lean(),
      UserAchievementsModuleModel.find({ userId }).lean(),
    ]);

    const earnedIds = new Set(userEarned.map((a) => a.achievementId));

    const result = allAchievements.map((achievement) => ({
      ...achievement,
      id: achievement._id,
      earned: earnedIds.has(achievement._id.toString()),
    }));

    return result;
  }
}
