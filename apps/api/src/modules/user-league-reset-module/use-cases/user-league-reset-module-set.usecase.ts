import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";

export class UserLeagueResetModuleSetUseCase {
  async handle(userId: string) {
    const result = await PracticeResultModuleModel.aggregate([
      { $match: { isActive: true, userId: userId } },
      {
        $group: {
          _id: "$userId",
          xpEarned: { $sum: "$xpEarned" },
        },
      },
      {
        $lookup: {
          from: "user-league",
          let: { xp: "$xpEarned" },
          pipeline: [
            {
              $match: {
                $expr: { $lte: ["$minXp", "$$xp"] },
              },
            },
            { $sort: { minXp: -1 } },
            { $limit: 1 },
          ],
          as: "league",
        },
      },
      {
        $unwind: "$league",
      },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          xpEarned: 1,
          leagueName: "$league.title",
          leagueId: "$league._id",
        },
      },
    ])
      .exec()
      .then((result) => result[0] ?? null);

    if (!result) {
      return null;
    }

    await UserModuleModel.updateOne(
      { userId: userId },
      {
        $set: {
          leagueId: result.leagueId,
          leagueTitle: result.leagueName,
        },
      }
    ).exec();
  }
}
