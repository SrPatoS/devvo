import type { Context } from "hono";
import { AdminLeagueListLeaguesUseCase } from "./use-cases/admin-league-list-leagues.usecase.ts";
import { AdminLeagueGetActiveSeasonUseCase } from "./use-cases/admin-league-get-active-season.usecase.ts";
import { AdminLeagueListBucketsUseCase } from "./use-cases/admin-league-list-buckets.usecase.ts";

export class AdminLeagueModuleController {
  async listLeagues(c: Context) {
    const result = await new AdminLeagueListLeaguesUseCase().handle();
    return c.json({ success: true, data: result });
  }

  async getActiveSeason(c: Context) {
    const result = await new AdminLeagueGetActiveSeasonUseCase().handle();
    return c.json({ success: true, data: result });
  }

  async listBuckets(c: Context) {
    const seasonId = c.req.param("seasonId");
    const result = await new AdminLeagueListBucketsUseCase().handle(seasonId);
    return c.json({ success: true, data: result });
  }
}
