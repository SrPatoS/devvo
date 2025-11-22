import type { ApiResponse } from "../../../application/api/application.api.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserLevelModuleModel } from "../user-level-module.schema.ts";

type UserLevelRead = {
  xp: number;
  stars: number;
  level: number;
  levelTitle: string;
};

export class UserLevelModuleReadUseCase {
  async handle(userId: string): Promise<ApiResponse> {
    const [firstLevel, result] = await Promise.all([
      await UserLevelModuleModel.findOne({
        isActive: true,
        xpRequired: 0,
      })
        .lean()
        .exec(),
      (await PracticeResultModuleModel.aggregate([
        {
          $match: {
            isActive: true,
            userId: userId,
          },
        },
        {
          $group: {
            _id: "$userId",
            userId: { $first: "$userId" },
            xpEarned: { $sum: "$xpEarned" },
            stars: { $avg: "$stars" },
          },
        },
        {
          $lookup: {
            from: "user-level",
            let: { xp: "$xpEarned" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      {
                        $lte: ["$xpRequired", "$$xp"],
                      },
                    ],
                  },
                },
              },
              {
                $sort: {
                  xpRequired: -1,
                },
              },
              {
                $limit: 1,
              },
            ],
            as: "level",
          },
        },
        {
          $project: {
            _id: 0,
            xp: "$xpEarned",
            stars: { $trunc: ["$stars", 1] },
            levelTitle: { $first: "$level.title" },
            level: { $first: "$level.level" },
          },
        },
      ]).exec()) as UserLevelRead[],
    ]);

    const res = {
      message: "",
      success: true,
      data: result.length
        ? result[0]
        : {
            stars: 0,
            xp: 0,
            level: firstLevel?.level ?? 1,
            levelTitle: firstLevel?.title ?? "Sem Nível",
          },
    };

    return res;
  }
}
