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
    ]).exec();

    if (!result.length) {
      return null;
    }

    await Promise.all(
      result.map(async (item) => {
        await UserModuleModel.updateOne(
          { _id: userId },
          {
            $set: {
              leagueId: item.leagueId,
              leagueTitle: item.leagueName,
            },
          }
        ).exec();
      })
    );
  }
}
