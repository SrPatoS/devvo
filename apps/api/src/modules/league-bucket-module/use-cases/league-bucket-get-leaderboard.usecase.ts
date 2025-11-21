import { BadRequestError } from "../../../application/error/application.error.ts";
import { LeagueSeasonModuleModel } from "../../league-season-module/league-season-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { LeagueBucketModuleModel } from "../league-bucket-module.schema.ts";

export class LeagueBucketGetLeaderboardUseCase {
  async handle(userId: string) {
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) {
      throw new BadRequestError({ message: "No active season found." });
    }

    const bucket = await LeagueBucketModuleModel.findOne({
      seasonId: activeSeason._id,
      "users.userId": userId,
    });

    if (!bucket) {
      return null;
    }

    const sortedUsers = bucket.users.sort((a, b) => b.xp - a.xp);

    const ranking = sortedUsers.map((u, index) => ({
      userId: u.userId,
      name: u.name,
      profilePicture: u.profilePicture,
      xp: u.xp,
      rank: index + 1,
    }));

    const userEntry = ranking.find((u) => u.userId === userId);

    const user = await UserModuleModel.findById(userId);

    return {
      league: user?.leagueTitle || "Unknown",
      seasonEndsAt: activeSeason.endDate,
      ranking: ranking,
      userRank: userEntry?.rank || 0,
    };
  }
}
