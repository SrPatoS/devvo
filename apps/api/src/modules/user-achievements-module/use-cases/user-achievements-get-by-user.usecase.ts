import { UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";

export class UserAchievementsGetByUserUseCase {
  async handle(userId: string) {
    const achievements = await UserAchievementsModuleModel.find({
      userId,
    }).sort({ date: -1 });

    return achievements.map((achievement) => ({
      id: achievement._id.toString(),
      name: achievement.name,
      icon: achievement.icon,
      date: achievement.date,
      unlocked: true,
    }));
  }
}
