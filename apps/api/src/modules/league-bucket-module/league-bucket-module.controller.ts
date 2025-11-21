import type { Context } from "hono";
import { LeagueBucketGetLeaderboardUseCase } from "./use-cases/league-bucket-get-leaderboard.usecase.ts";

export class LeagueBucketModuleController {
  async getLeaderboard(c: Context) {
    const userId = c.get("userId") as string;
    const result = await new LeagueBucketGetLeaderboardUseCase().handle(userId);
    
    if (!result) {
        // Return a default/placeholder ranking for new users
        return c.json({
            success: true,
            data: {
                league: "Sem Liga",
                seasonEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                ranking: [],
                userRank: 0,
                promotionCutoff: 0,
                demotionCutoff: 0,
            },
            message: "Você ainda não está em uma liga. Complete algumas lições para entrar!"
        });
    }

    return c.json({
      success: true,
      data: result,
    });
  }
}
