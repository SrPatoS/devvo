import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleReadUseCase {
  async handle(userId: string) {
    const units = await UnitModuleModel.aggregate([
      {
        $match: {
          isActive: true,
        },
      },
      {
        $sort: {
          order: 1,
        },
      },
      {
        $lookup: {
          from: "practice-result",
          localField: "_id",
          foreignField: "unitId",
          as: "result",
          let: { userId: "019a4332-4f5b-775a-9624-043546bb9456" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$userId", "$$userId"],
                },
              },
            },
          ],
        },
      },
      {
        $addFields: {
          completed: {
            $cond: [
              {
                $gt: [
                  {
                    $size: {
                      $filter: {
                        input: "$result",
                        as: "r",
                        cond: { $eq: ["$$r.score", 100] },
                      },
                    },
                  },
                  0,
                ],
              },
              true,
              false,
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

    return units;
  }
}
