import type { IScheduled } from "../application/node-cron/node-cron.ts";

export class UserLeagueScheduled implements IScheduled {
  cron = "0 12 * * 5";

  async consumer() {}
}
