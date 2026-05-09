import { UserAchievementCheckService } from "../services/user-achievement-check.service.ts";
import { UserAchievementsModuleCache } from "../user-achievements-module.cache.ts";

type CreatedAchievement = {
  practiceId: string; // Keep for backward compat in signature if needed
  userId: string;
  date: Date;
}

export class UserAchievementsModuleCreateUseCase {
  private readonly userAchievementsModuleCache: UserAchievementsModuleCache;
  private readonly checkService: UserAchievementCheckService;

  constructor() {
    this.userAchievementsModuleCache = new UserAchievementsModuleCache();
    this.checkService = new UserAchievementCheckService();
  }

  async handle(data: CreatedAchievement) {
    // Trigger global achievement check for the user
    await this.checkService.checkAll(data.userId);

    // Invalidate cache
    try {
      await this.userAchievementsModuleCache.delete(data.userId);
    } catch (error) {
      console.error("Error invalidating achievements cache:", error);
    }
  }
}
