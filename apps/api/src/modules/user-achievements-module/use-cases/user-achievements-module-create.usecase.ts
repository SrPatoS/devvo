import { logger } from "../../../logger.ts";
import { type PracticeModule, PracticeModuleModel } from "../../practice-module/practice-module.schema.ts";
import { type UserAchievementsModule, UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";


type CreatedAchievement = {
  practiceId: string;
  userId: string;
  date: Date;
}

export class UserAchievementsModuleCreateUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;
  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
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
      await UserAchievementsModuleModel.updateOne({
        hash: achievement.hash
      }, {
        $set: achievement
      }, { upsert: true }).exec();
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
