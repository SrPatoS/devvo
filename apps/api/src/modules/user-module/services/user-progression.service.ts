import { UserModuleModel } from "../user-module.schema.ts";
import { UnitModuleModel } from "../../unit-module/unit-module.schema.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";

export class UserProgressionService {
  async checkAndUpgradeLevel(userId: string) {
    const user = await UserModuleModel.findById(userId);
    if (!user) return;

    const currentDifficulty = user.difficultyLevel;
    const interestedLanguages = user.interestedLanguages;

    // Find all active units for the current difficulty and languages
    const totalUnits = await UnitModuleModel.countDocuments({
      isActive: true,
      difficultyLevel: currentDifficulty,
      languageId: { $in: interestedLanguages },
    });

    console.log(`Checking progression for user ${userId}. Total units in ${currentDifficulty}: ${totalUnits}`);

    if (totalUnits === 0) {
      console.log("No units found for this level/language.");
      return;
    }

    // Find all completed units for this user
    const completedUnits = await PracticeResultModuleModel.distinct("unitId", {
      userId: userId,
      isCompleted: true,
    });

    // We need to check if the completed units match the total units for the current level
    // Since distinct returns all unitIds, we need to filter them to match the current level's units
    const levelUnits = await UnitModuleModel.find({
      isActive: true,
      difficultyLevel: currentDifficulty,
      languageId: { $in: interestedLanguages },
    }).select("_id");

    const levelUnitIds = levelUnits.map((u) => u._id.toString());
    const completedLevelUnitsCount = levelUnitIds.filter((id) =>
      completedUnits.includes(id)
    ).length;

    console.log(`User completed ${completedLevelUnitsCount}/${totalUnits} units in ${currentDifficulty}`);

    if (completedLevelUnitsCount >= totalUnits) {
      // Upgrade level
      let nextLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | null = null;

      if (currentDifficulty === "BEGINNER") nextLevel = "INTERMEDIATE";
      else if (currentDifficulty === "INTERMEDIATE") nextLevel = "ADVANCED";

      if (nextLevel) {
        user.difficultyLevel = nextLevel;
        await user.save();
        console.log(`User ${userId} upgraded to ${nextLevel}`);
      }
    }
  }
}
