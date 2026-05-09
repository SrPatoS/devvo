import { AchievementModuleModel, AchievementCategory } from "../../achievement-module/achievement-module.schema.ts";
import { UserAchievementsModuleModel } from "../user-achievements-module.schema.ts";
import { UnitModuleModel } from "../../unit-module/unit-module.schema.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { logger } from "../../../logger.ts";

export class UserAchievementCheckService {
  async checkAll(userId: string) {
    const allAchievements = await AchievementModuleModel.find({ isActive: true }).lean();
    
    // We only care about PROGRESSION for now (UNITS_COMPLETED)
    // In a real app, this would be more dynamic or event-driven
    const completedUnitsCount = await PracticeResultModuleModel.countDocuments({
      userId,
      isCompleted: true,
      isActive: true,
    });

    for (const achievement of allAchievements) {
      let isEligible = false;

      if (achievement.requirementCode === "UNITS_COMPLETED") {
        if (completedUnitsCount >= achievement.requirementValue) {
          isEligible = true;
        }
      }

      // Add more logic for STREAK_DAYS, NIGHT_OWL, etc.

      if (isEligible) {
        const hash = HashHelper.hashMd5(`${userId}-${achievement._id}`);
        
        const existing = await UserAchievementsModuleModel.findOne({ hash }).lean();
        if (!existing) {
          await UserAchievementsModuleModel.create({
            achievementId: achievement._id,
            userId,
            hash,
            date: new Date(),
          });
          logger.info(`✨ User ${userId} earned achievement: ${achievement.title}`);
          // Here we could also award XP/Coins to the user profile
        }
      }
    }
  }
}
