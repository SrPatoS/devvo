import { UserModuleModel } from "../user-module.schema.ts";
import { UserAchievementsModuleModel } from "../../user-achievements-module/user-achievements-module.schema.ts";
import { UserLeagueModuleModel } from "../../user-league-module/user-league-module.schema.ts";
import { LeagueBucketModuleModel } from "../../league-bucket-module/league-bucket-module.schema.ts";

export class UserDeleteAccountUseCase {
  async handle(userId: string) {
    console.log(`Hard deleting user ${userId}...`);

    // 1. Delete User Achievements
    await UserAchievementsModuleModel.deleteMany({ userId });

    // 2. Delete User League History
    await UserLeagueModuleModel.deleteMany({ userId });

    // 3. Remove from League Bucket (if any)
    await LeagueBucketModuleModel.updateMany(
      { "ranking.userId": userId },
      { $pull: { ranking: { userId } } }
    );

    // 4. Delete User Profile
    await UserModuleModel.findByIdAndDelete(userId);

    console.log(`User ${userId} deleted successfully.`);
  }
}
