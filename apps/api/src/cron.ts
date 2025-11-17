import type { IScheduled } from "./application/node-cron/node-cron.ts";
import { UserLeagueScheduled } from "./scheduled/user-league.scheduled.ts";

export const cronList: IScheduled[] = [new UserLeagueScheduled()];
