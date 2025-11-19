import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { UserLeagueResetModuleRunUseCase } from "../modules/user-league-reset-module/use-cases/user-league-reset-module-run.usecase.ts";

export class UserLeagueScheduled implements IScheduled {
  cron = "0 12 * * 5";

  async consumer() {
    await new UserLeagueResetModuleRunUseCase().handle();
  }
}
