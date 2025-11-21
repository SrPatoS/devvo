import type { Context } from "hono";
import { LeagueBucketGetLeaderboardUseCase } from "./use-cases/league-bucket-get-leaderboard.usecase.ts";

export class LeagueBucketModuleController {
  async getLeaderboard(c: Context) {
    const userId = c.get("userId") as string;
    const result = await new LeagueBucketGetLeaderboardUseCase().handle(userId);
    
    if (!result) {
        return c.json({
            success: true,
            data: null,
            message: "User is not in a league yet."
        });
    }

    return c.json({
      success: true,
      data: result,
    });
  }
}
