import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";

export class UserCalculateStreakUseCase {
  async handle(userId: string): Promise<number> {
    // Get all unique active days for the user, sorted by date descending
    const activeDays = await PracticeResultModuleModel.aggregate([
      { $match: { userId: userId, score: { $gt: 0 } } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
            day: { $dayOfMonth: "$date" },
          },
          date: { $first: "$date" },
        },
      },
      { $sort: { date: -1 } },
    ]);

    if (activeDays.length === 0) return 0;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    let streak = 0;
    let expectedDate = new Date(activeDays[0].date);
    expectedDate = new Date(expectedDate.getFullYear(), expectedDate.getMonth(), expectedDate.getDate());

    // Check if the most recent activity is today or yesterday
    if (expectedDate.getTime() !== today.getTime() && expectedDate.getTime() !== yesterday.getTime()) {
      return 0;
    }

    // Iterate and count consecutive days
    for (const day of activeDays) {
      const currentDate = new Date(day.date);
      const normalizedCurrent = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

      if (normalizedCurrent.getTime() === expectedDate.getTime()) {
        streak++;
        expectedDate.setDate(expectedDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  }
}
