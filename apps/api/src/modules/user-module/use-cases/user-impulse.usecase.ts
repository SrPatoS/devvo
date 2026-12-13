import type { ApiResponse } from "../../../application/api/application.api.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserInventoryModuleModel } from "../../store-module/user-inventory-module.schema.ts";
import { StoreModuleModel } from "../../store-module/store-module.schema.ts";
import type { UserImpulseResponse } from "../user-module.validation.ts";

export class UserImpulseUseCase {
  async handle(userId: string): Promise<ApiResponse> {
    const data: UserImpulseResponse = {
      lastConcludedAt: null,
      isStreakActiveToday: false,
      currentStreak: 0,
      streakHistory: [false, false, false, false, false, false, false],
    };

    const result: ApiResponse<UserImpulseResponse> = {
      success: true,
      data,
      message: "User impulse data retrieved successfully",
      errors: [],
    };

    const userData = await PracticeResultModuleModel.aggregate([
      {
        $match: {
          userId: userId,
          isCompleted: true,
        },
      },
      { $sort: { date: -1 } },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$date",
              timezone: "-03:00",
            },
          },
          lastDate: { $first: "$date" },
        },
      },
      { $sort: { _id: -1 } },
      {
        $group: {
          _id: null,
          allDates: { $push: "$lastDate" },
          dateStrings: { $push: "$_id" },
        },
      },
      {
        $project: {
          _id: 0,
          lastConcludedAt: {
            $arrayElemAt: ["$allDates", 0],
          },
          isStreakActiveToday: {
            $eq: [
              {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: { $arrayElemAt: ["$allDates", 0] },
                },
              },
              {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$$NOW",
                  timezone: "-03:00",
                },
              },
            ],
          },
          streakData: {
            $reduce: {
              input: "$allDates",
              initialValue: {
                count: 0,
                prevDate: null,
                broken: false,
              },
              in: {
                $let: {
                  vars: {
                    diff: {
                      $cond: [
                        {
                          $eq: ["$$value.prevDate", null],
                        },
                        0,
                        {
                          $dateDiff: {
                            startDate: "$$this",
                            endDate: "$$value.prevDate",
                            unit: "day",
                            timezone: "-03:00",
                          },
                        },
                      ],
                    },
                  },
                  in: {
                    $cond: [
                      {
                        $or: ["$$value.broken", { $gt: ["$$diff", 1] }],
                      },
                      {
                        count: "$$value.count",
                        prevDate: "$$this",
                        broken: true,
                      },
                      {
                        count: {
                          $add: ["$$value.count", 1],
                        },
                        prevDate: "$$this",
                        broken: false,
                      },
                    ],
                  },
                },
              },
            },
          },
          streakHistory: {
            $map: {
              input: { $range: [0, 7] },
              as: "dayOffset",
              in: {
                $let: {
                  vars: {
                    targetDate: {
                      $dateToString: {
                        format: "%Y-%m-%d",
                        date: {
                          $dateSubtract: {
                            startDate: "$$NOW",
                            unit: "day",
                            amount: "$$dayOffset",
                          },
                        },
                        timezone: "-03:00",
                      },
                    },
                  },
                  in: {
                    $in: ["$$targetDate", "$dateStrings"],
                  },
                },
              },
            },
          },
        },
      },
      {
        $project: {
          lastConcludedAt: 1,
          isStreakActiveToday: 1,
          streakHistory: {
            $reverseArray: "$streakHistory",
          },
          currentStreak: {
            $let: {
              vars: {
                daysSinceLast: {
                  $dateDiff: {
                    startDate: {
                      $dateTrunc: {
                        unit: "day",
                        date: "$lastConcludedAt",
                        timezone: "-03:00",
                      },
                    },
                    endDate: {
                      $dateTrunc: {
                        unit: "day",
                        date: "$$NOW",
                        timezone: "-03:00",
                      },
                    },
                    unit: "day",
                  },
                },
              },
              in: {
                $cond: [
                  { $gt: ["$$daysSinceLast", 1] },
                  0,
                  "$streakData.count",
                ],
              },
            },
          },
          daysSinceLast: {
            $dateDiff: {
              startDate: {
                $dateTrunc: {
                  unit: "day",
                  date: "$lastConcludedAt",
                  timezone: "-03:00",
                },
              },
              endDate: {
                $dateTrunc: {
                  unit: "day",
                  date: "$$NOW",
                  timezone: "-03:00",
                },
              },
              unit: "day",
            },
          },
          streakData: 1,
        },
      },
    ]).exec();

    if (userData.length) {
      result.data!.lastConcludedAt = userData[0].lastConcludedAt as Date;
      result.data!.isStreakActiveToday = userData[0].isStreakActiveToday;
      result.data!.currentStreak = userData[0].currentStreak;
      result.data!.streakHistory = userData[0].streakHistory;

      // --- STREAK FREEZE LOGIC ---
      const daysSinceLast = userData[0].daysSinceLast || 0;
      
      // If gap is exactly 2 days (missed 1 day) and streak would be 0
      if (daysSinceLast > 1 && result.data!.currentStreak === 0) {
        // Look for an active Streak Freeze in inventory
        const freezeItem = await StoreModuleModel.findOne({ 
          isActive: true, 
          "metadata.effect": "STREAK_FREEZE" 
        });

        if (freezeItem) {
          const activeFreeze = await UserInventoryModuleModel.findOne({
            userId,
            itemId: freezeItem._id,
            isActive: true
          }).sort({ purchasedAt: 1 });

          if (activeFreeze) {
            // "Save" the streak!
            // We use the count from the aggregation before it was reset to 0
            result.data!.currentStreak = userData[0].streakData.count;
            
            // Consume the freeze
            await UserInventoryModuleModel.updateOne(
              { _id: activeFreeze._id },
              { $set: { isActive: false } }
            );

            result.message = "Seu ímpeto foi protegido pelo Protetor de Ímpeto! ✨";
          }
        }
      }
    }

    return result;
  }
}
