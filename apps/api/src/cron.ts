import type { IScheduled } from "./application/node-cron/node-cron.ts";
import { LeagueSeasonScheduled } from "./scheduled/league-season.scheduled.ts";
import { UserDeletionCleanupScheduled } from "./scheduled/user-deletion-cleanup.scheduled.ts";
import { UserLeagueScheduled } from "./scheduled/user-league.scheduled.ts";
import { DailyMessageScheduled } from "./scheduled/daily-message.scheduled.ts";
import { StreakReminderScheduled } from "./scheduled/streak-reminder.scheduled.ts";

export const cronList: IScheduled[] = [
  new UserLeagueScheduled(),
  new UserDeletionCleanupScheduled(),
  new LeagueSeasonScheduled(),
  new DailyMessageScheduled(),
  new StreakReminderScheduled(),
];
