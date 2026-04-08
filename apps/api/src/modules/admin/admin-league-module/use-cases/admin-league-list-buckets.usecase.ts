import { LeagueBucketModuleModel } from "../../../league-bucket-module/league-bucket-module.schema.ts";
import { UserLeagueModuleModel } from "../../../user-league-module/user-league-module.schema.ts";

export class AdminLeagueListBucketsUseCase {
  async handle(seasonId: string) {
    const buckets = await LeagueBucketModuleModel.find({ seasonId });
    const leagues = await UserLeagueModuleModel.find();

    return buckets.map((bucket: any) => {
      const league = leagues.find((l: any) => l._id.toString() === bucket.leagueId);
      return {
        ...bucket.toObject(),
        leagueTitle: league?.title || "Unknown",
        userCount: bucket.users.length,
      };
    });
  }
}
