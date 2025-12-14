import { logger } from "../../../logger.ts";
import { type PracticeModule, PracticeModuleModel } from "../../practice-module/practice-module.schema.ts";
import { type UserAchievementsModule, UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";
import { NotificationProvider } from "../../../providers/notification/notification.provider.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";

type CreatedAchievement = {
  practiceId: string;
  userId: string;
  date: Date;
}

export class UserAchievementsModuleCreateUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;
  private readonly notificationProvider: NotificationProvider;

  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
    this.notificationProvider = new NotificationProvider();
  }

  async handle(data: CreatedAchievement) {
    const practice = <PracticeModule>await PracticeModuleModel.findOne({
      _id: data.practiceId,
    })
      .select({ achievements: true })
      .exec();

    if (!practice || !practice.achievements) {
      logger.error(
        `User AchievementsModuleCreateUseCase does not exist: ${data.practiceId}`
      );
      return;
    }

    const user = await UserModuleModel.findById(data.userId).select("pushToken").lean();

    const achievements: UserAchievementsModule[] = practice.achievements.map((achievement) => {
      return {
        name: achievement.name,
        icon: achievement.icon,
        practiceId: data.practiceId,
        userId: data.userId,
        date: data.date,
        hash: HashHelper.hashMd5(`${data.userId}-${data.practiceId}-${achievement.name}`),
      }
    });

    await Promise.all(achievements.map(async achievement => {
      const result = await UserAchievementsModuleModel.updateOne({
        hash: achievement.hash
      }, {
        $set: achievement
      }, { upsert: true }).exec();

      if (result.upsertedCount > 0 && user?.pushToken) {
        await this.notificationProvider.send(
          user.pushToken,
          "Nova Conquista Desbloqueada! 🏆",
          `Você conquistou: ${achievement.name}`,
          { type: "achievement", achievement }
        );
      }
    }));

    // Invalidate achievements cache to ensure fresh data on next request
    if (achievements.length > 0) {
      try {
        await this.userAchievementsModuleCache.delete(data.userId);
      } catch (error) {
        console.error("Error invalidating achievements cache:", error);
      }
    }
  }
}
