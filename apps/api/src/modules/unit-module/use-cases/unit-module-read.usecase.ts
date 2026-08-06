import type { ApiResponse } from "../../../application/api/application.api.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { UnitModuleModel } from "../unit-module.schema.ts";
import { UserProgressionService } from "../../user-module/services/user-progression.service.ts";

export class UnitModuleReadUseCase {
  private progressionService = new UserProgressionService();
  constructor() {}

  async handle(userId: string, languageId?: string): Promise<ApiResponse> {
    // Auto-check progression to keep level in sync
    await this.progressionService.checkAndUpgradeLevel(userId);

    // Fetch user to get preferences
    const user = await UserModuleModel.findById(userId).lean();
    if (!user) {
      throw new NotFoundError({ message: "Usuário não encontrado." });
    }

    const matchQuery: any = {
      isActive: true,
      difficultyLevel: user.difficultyLevel,
    };

    if (languageId) {
      matchQuery.languageId = languageId;
    } else {
      matchQuery.languageId = { $in: user.interestedLanguages };
    }

    const units = await UnitModuleModel.aggregate([
      {
        $match: matchQuery,
      },
      { $sort: { order: 1 } },
      {
        $lookup: {
          from: "practice-result",
          let: { unitId: "$_id", userId: userId },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$unitId", "$$unitId"] },
                    { $eq: ["$userId", "$$userId"] },
                  ],
                },
              },
            },
          ],
          as: "result",
        },
      },
      {
        $addFields: {
          completed: {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: "$result",
                    as: "r",
                    cond: { $eq: ["$$r.isCompleted", true] },
                  },
                },
              },
              0,
            ],
          },
        },
      },
      {
        $project: {
          id: "$_id",
          title: 1,
          icon: 1,
          color: 1,
          order: 1,
          prerequisiteUnitId: 1,
          completed: 1,
          description: 1,
          difficultyLevel: 1,
          language: 1,
          languageId: 1,
          // Include lesson/practice metadata for the detail view
          lesson: 1,
          practice: 1,
          progress: { $ifNull: [{ $first: "$result.score" }, 0] },
        },
      },
    ]).exec();

    for (const unit of units) {
      if (!unit.prerequisiteUnitId) {
        unit.status = unit.completed ? "completed" : "available";
      } else {
        const prereq = units.find((u) => u.id === unit.prerequisiteUnitId);
        if (prereq?.completed) {
          unit.status = unit.completed ? "completed" : "available";
        } else {
          unit.status = "locked";
        }
      }
    }

    return { success: true, data: units };
  }
}
