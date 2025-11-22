import type { Context } from "hono";
import { QueryHelper } from "../../application/helper/query.helper.ts";
import { LeagueBucketGetLeaderboardUseCase } from "./use-cases/league-bucket-get-leaderboard.usecase.ts";

export class LeagueBucketModuleController {
  async getLeaderboard(c: Context) {
    const userId = c.get("userId") as string;
    const result = await new LeagueBucketGetLeaderboardUseCase().handle(userId);

    if (!result) {
      return c.json({
        success: true,
        data: {
          league: "Sem Liga",
          seasonEndsAt: QueryHelper.getNextSunday().toISOString(),
          ranking: [],
          userRank: 0,
          promotionCutoff: 0,
          demotionCutoff: 0,
        },
        message:
          "Você ainda não está em uma liga. Complete algumas lições para entrar!",
      });
    }

    return c.json({
      success: true,
      data: result,
    });
  }
}
