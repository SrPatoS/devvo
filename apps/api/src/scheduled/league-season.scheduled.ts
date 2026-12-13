import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { LeagueSeasonCloseUseCase } from "../modules/league-season-module/use-cases/league-season-close.usecase.ts";
import { LeagueSeasonStartUseCase } from "../modules/league-season-module/use-cases/league-season-start.usecase.ts";

export class LeagueSeasonScheduled implements IScheduled {
  // Run every Sunday at midnight
  cron = "0 0 * * 0";

  async consumer() {
    console.log("Running League Season Reset...");
    try {
      await new LeagueSeasonCloseUseCase().handle();
      await new LeagueSeasonStartUseCase().handle();
      console.log("League Season Reset Completed.");
    } catch (error) {
      console.error("Error during League Season Reset:", error);
    }
  }
}
