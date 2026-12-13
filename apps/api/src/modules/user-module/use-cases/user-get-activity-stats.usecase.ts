import type { ApiResponse } from "../../../application/api/application.api.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserGetActivityStatsUseCase {
  constructor() {}

  async handle(userId: string): Promise<ApiResponse> {
    const now = new Date();
    const user = await UserModuleModel.findById(userId);
    const dailyGoal = user?.dailyGoal || 100;

    const weekStart = new Date(now);
    const dayOfWeek = weekStart.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    weekStart.setDate(weekStart.getDate() + diff);
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    // Fetch all results for the current week in a single query
    const weekResults = await PracticeResultModuleModel.find({
      userId,
      date: { $gte: weekStart, $lte: weekEnd },
    }).lean();

    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(now);
    todayEnd.setHours(23, 59, 59, 999);

    const todayResults = weekResults.filter(
      (r) => r.date >= todayStart && r.date <= todayEnd
    );

    const dailyXp = todayResults.reduce(
      (sum, result) => sum + (result.xpEarned || 0),
      0
    );

    const completedPracticesToday = todayResults.filter(
      (result) => result.isCompleted
    ).length;
    const dailyChallengeGoal = 3; // Fixed goal for completed exercises

    const weeklyActivity = [];
    const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    for (let i = 0; i < 7; i++) {
      const dayStart = new Date(weekStart);
      dayStart.setDate(weekStart.getDate() + i);
      dayStart.setHours(0, 0, 0, 0);

      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const dayXp = weekResults
        .filter((r) => r.date >= dayStart && r.date <= dayEnd)
        .reduce((sum, result) => sum + (result.xpEarned || 0), 0);

      weeklyActivity.push({
        day: daysOfWeek[dayStart.getDay()],
        xp: dayXp,
      });
    }

    const result = {
      dailyXp,
      dailyGoal,
      dailyChallenge: {
        completed: completedPracticesToday,
        goal: dailyChallengeGoal,
      },
      weeklyActivity,
    };

    return { success: true, data: result };
  }
}
