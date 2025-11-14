import type { ApiResponse } from "../../../application/api/application.api.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { UnitModuleModel } from "../../unit-module/unit-module.schema.ts";
import { PracticeResultModuleModel } from "../practice-result-module.schema.ts";
import type { AdherenceResult } from "../practice-result-module.validation.ts";

export class PracticeResultModuleIndicatorsUseCase {
  async handle(userId: string): Promise<ApiResponse> {
    const date = QueryHelper.currentTodayRangeQuery();

    const [todayCompletedPractices, avgStars, adherence] = await Promise.all([
      (await PracticeResultModuleModel.aggregate([
        {
          $match: {
            isCompleted: true,
            attemptedAt: date,
            userId: userId,
            isActive: true,
          },
        },
        {
          $group: {
            _id: null,
            count: { $sum: 1 },
          },
        },
      ])
        .exec()
        .then((results) => (results.length ? results[0].count : 0))) as number,
      (await PracticeResultModuleModel.aggregate([
        {
          $match: {
            isCompleted: true,
            userId: userId,
            isActive: true,
          },
        },
        {
          $group: {
            _id: null,
            count: { $avg: "$stars" },
          },
        },
      ])
        .exec()
        .then((results) => (results.length ? results[0].count : 0))) as number,
      (await UnitModuleModel.aggregate([
        {
          $match: { isActive: true },
        },
        {
          $lookup: {
            from: "practice-result",
            localField: "_id",
            foreignField: "unitId",
            as: "result",
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$userId", userId] },
                      { $eq: ["$isCompleted", true] },
                      { $eq: ["$isActive", true] },
                    ],
                  },
                },
              },
            ],
          },
        },
        {
          $addFields: {
            isCompleted: {
              $gt: [{ $size: "$result" }, 0],
            },
          },
        },
        {
          $group: {
            _id: null,
            completedCount: {
              $sum: {
                $cond: [{ $eq: ["$isCompleted", true] }, 1, 0],
              },
            },
            notCompletedCount: {
              $sum: {
                $cond: [{ $eq: ["$isCompleted", false] }, 1, 0],
              },
            },
          },
        },
        {
          $project: {
            _id: false,
            notCompletedCount: true,
            completedCount: true,
            adherence: {
              $round: {
                $multiply: [
                  {
                    $divide: ["$completedCount", "$notCompletedCount"],
                  },
                  100,
                ],
              },
            },
          },
        },
      ])
        .exec()
        .then((results) =>
          results.length
            ? results[0]
            : {
                adherence: 0,
                completedCount: 0,
                notCompletedCount: 0,
              }
        )) as AdherenceResult,
    ]);

    const todayMax = 3;

    const result = {
      adherence: adherence.adherence,
      averageStars: avgStars,
      todayCompletedPractices: {
        current: Math.min(todayCompletedPractices, todayMax),
        max: todayMax,
      },
    };

    return {
      success: true,
      message: "Practice result indicators fetched successfully",
      data: result,
    };
  }
}
