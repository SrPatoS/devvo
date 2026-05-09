import { providers } from "../providers/provider.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { PracticeResultModuleModel } from "../modules/practice-result-module/practice-result-module.schema.ts";
import { UserAchievementsModuleModel } from "../modules/user-achievements-module/user-achievements-module.schema.ts";

const reset = async () => {
  console.log("Connecting to DB...");
  await Promise.all(providers.map((p) => p.awake()));

  try {
    console.log("Cleaning up all users stats...");
    await UserModuleModel.updateMany({}, {
      $set: {
        level: 1,
        xp: 0,
        stars: 0,
        points: 0,
        hearts: 5,
        maxHearts: 5,
        difficultyLevel: "BEGINNER",
        levelId: null,
        levelTitle: null,
        leagueId: null,
        leagueTitle: null,
      }
    });

    console.log("Cleaning up all practice results...");
    await PracticeResultModuleModel.deleteMany({});

    console.log("Cleaning up all user achievements...");
    await UserAchievementsModuleModel.deleteMany({});

    console.log("✅ Reset completed successfully!");
  } catch (error) {
    console.error("❌ Reset failed", error);
  } finally {
    await Promise.all(providers.map((p) => p.destroy()));
    process.exit(0);
  }
};

reset();
