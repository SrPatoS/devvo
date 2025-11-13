import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleReadUseCase {
  async handle(userId: string) {
    const units = await UnitModuleModel.aggregate([
      { $match: { isActive: true } },
      { $sort: { order: 1 } },
      {
        $lookup: {
          from: "units",
          localField: "_id",
          foreignField: "unitId",
          as: "userProgress",
          pipeline: [
            { $match: { userId } },
            {
              $project: {
                correctAnswersCount: 1,
                wrongAnswersCount: 1,
                attemptedAt: 1,
              },
            },
          ],
        },
      },
      {
        $addFields: {
          progress: {
            $cond: [
              { $gt: [{ $size: "$userProgress" }, 0] },
              {
                $multiply: [
                  {
                    $divide: [
                      {
                        $arrayElemAt: ["$userProgress.correctAnswersCount", 0],
                      },
                      {
                        $add: [
                          {
                            $arrayElemAt: [
                              "$userProgress.correctAnswersCount",
                              0,
                            ],
                          },
                          {
                            $arrayElemAt: [
                              "$userProgress.wrongAnswersCount",
                              0,
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  100,
                ],
              },
              0,
            ],
          },
          lastAttempt: { $arrayElemAt: ["$userProgress.attemptedAt", 0] },
        },
      },
      {
        $project: {
          id: "$_id",
          title: 1,
          icon: 1,
          color: 1,
          order: 1,
          progress: 1,
          prerequisiteUnitId: 1,
          lastAttempt: 1,
        },
      },
    ]).exec();

    // Mapeia por id pra lookup rápido
    const unitMap = new Map(units.map((u) => [u.id, u]));

    // Define status baseado em prerequisiteUnitId e progresso
    const enriched = units.map((u) => {
      let status: "locked" | "available" | "in-progress" | "completed" =
        "locked";

      if (!u.prerequisiteUnitId) {
        // primeira unidade
        status =
          u.progress === 100
            ? "completed"
            : u.progress > 0
              ? "in-progress"
              : "available";
      } else {
        const prereq = unitMap.get(u.prerequisiteUnitId);
        const prereqCompleted = prereq && prereq.progress === 100;

        if (prereqCompleted) {
          status =
            u.progress === 100
              ? "completed"
              : u.progress > 0
                ? "in-progress"
                : "available";
        } else {
          status = "locked";
        }
      }

      return { ...u, status };
    });

    // Última concluída ou em progresso
    const last =
      enriched.find((u) => u.status === "in-progress") ||
      enriched.filter((u) => u.status === "completed").slice(-1)[0];

    if (!last) return enriched.slice(0, 4); // fallback

    const index = enriched.findIndex((u) => u.id === last.id);
    return enriched.slice(index - 1 < 0 ? 0 : index - 1, index + 3);
  }
}
