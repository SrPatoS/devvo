import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { UserStreakReminderUseCase } from "../modules/user-module/use-cases/user-streak-reminder.usecase.ts";

export class StreakReminderScheduled implements IScheduled {
  cron = "0 22 * * *";

  async consumer() {
    console.log("Running Streak Reminder Job...");
    try {
      await new UserStreakReminderUseCase().handle();
      console.log("Streak Reminder Job Completed.");
    } catch (error) {
      console.error("Error during Streak Reminder Job:", error);
    }
  }
}
