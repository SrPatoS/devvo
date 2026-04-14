import { UserModuleModel } from "../user-module.schema.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { NotificationProvider } from "../../../providers/notification/notification.provider.ts";
import { UserCalculateStreakUseCase } from "./user-calculate-streak.usecase.ts";

export class UserStreakReminderUseCase {
  private readonly notificationProvider: NotificationProvider;
  private readonly calculateStreakUseCase: UserCalculateStreakUseCase;

  constructor() {
    this.notificationProvider = new NotificationProvider();
    this.calculateStreakUseCase = new UserCalculateStreakUseCase();
  }

  async handle() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayEnd = new Date(todayStart);
    todayEnd.setHours(23, 59, 59, 999);

    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setDate(todayStart.getDate() - 1);
    const yesterdayEnd = new Date(yesterdayStart);
    yesterdayEnd.setHours(23, 59, 59, 999);

    // 1. Find users who practiced yesterday
    const usersWhoPracticedYesterday = await PracticeResultModuleModel.distinct("userId", {
      date: { $gte: yesterdayStart, $lte: yesterdayEnd },
      score: { $gt: 0 }
    });

    // 2. Find users who practiced today
    const usersWhoPracticedToday = await PracticeResultModuleModel.distinct("userId", {
      date: { $gte: todayStart, $lte: todayEnd },
      score: { $gt: 0 }
    });

    // 3. User IDs that practiced yesterday but not today
    const targetUserIds = usersWhoPracticedYesterday.filter(
      (id) => !usersWhoPracticedToday.includes(id)
    );

    if (targetUserIds.length === 0) {
      console.log("No users to notify for streak reminder.");
      return;
    }

    // 4. Get push tokens for these users
    const users = await UserModuleModel.find({
      _id: { $in: targetUserIds },
      pushToken: { $exists: true, $ne: null }
    }).select("pushToken name").lean();

    console.log(`Sending streak reminders to ${users.length} users.`);

    for (const user of users) {
      if (user.pushToken) {
        // Calculate the streak dynamically for the notification message
        const streak = await this.calculateStreakUseCase.handle(user._id.toString());
        
        if (streak > 0) {
          await this.notificationProvider.send(
            user.pushToken,
            "Ei, não perca sua ofensiva! 🔥",
            `Sua ofensiva de ${streak} dias está em risco. Complete uma prática agora para mantê-la viva!`,
            { type: "streak_reminder" }
          );
        }
      }
    }
  }
}
