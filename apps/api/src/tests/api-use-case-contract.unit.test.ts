import { describe, expect, it } from "bun:test";
import { join } from "node:path";

const apiUseCases = [
  "achievement-module/use-cases/achievement-module-read.usecase.ts",
  "auth-module/use-cases/auth-module-google.usecase.ts",
  "auth-module/use-cases/auth-module-login.usecase.ts",
  "auth-module/use-cases/auth-module-logout.usecase.ts",
  "auth-module/use-cases/auth-module-refresh-token.use-case.ts",
  "banner-module/use-cases/banner-complete.usecase.ts",
  "banner-module/use-cases/banner-list-active.usecase.ts",
  "friendship-module/use-cases/friendship-accept-request.usecase.ts",
  "friendship-module/use-cases/friendship-get-friend-profile.usecase.ts",
  "friendship-module/use-cases/friendship-list.usecase.ts",
  "friendship-module/use-cases/friendship-pending-list.usecase.ts",
  "friendship-module/use-cases/friendship-ranking.usecase.ts",
  "friendship-module/use-cases/friendship-reject-request.usecase.ts",
  "friendship-module/use-cases/friendship-remove.usecase.ts",
  "friendship-module/use-cases/friendship-search-users.usecase.ts",
  "friendship-module/use-cases/friendship-send-request.usecase.ts",
  "language-module/use-cases/language-module-read.usecase.ts",
  "league-bucket-module/use-cases/league-bucket-get-leaderboard.usecase.ts",
  "password-reset-module/use-cases/password-reset-module-reset.usecase.ts",
  "password-reset-module/use-cases/password-reset-module-send-code.usecase.ts",
  "practice-result-module/use-cases/practice-result-module-create.usecase.ts",
  "practice-result-module/use-cases/practice-result-module-indicators.usecase.ts",
  "privacy-terms/use-cases/privacy-terms-get.usecase.ts",
  "store-module/use-cases/purchase-store-item.usecase.ts",
  "store-module/use-cases/set-user-theme.usecase.ts",
  "transaction-module/use-cases/create-transaction.usecase.ts",
  "unit-module/use-cases/unit-module-get-lesson.usecase.ts",
  "unit-module/use-cases/unit-module-get-practice.usecase.ts",
  "unit-module/use-cases/unit-module-read.usecase.ts",
  "user-achievements-module/use-cases/user-achievements-get-by-user.usecase.ts",
  "user-level-module/use-cases/user-level-module-read.usecase.ts",
  "user-module/use-cases/user-change-password.usecase.ts",
  "user-module/use-cases/user-deduct-heart.usecase.ts",
  "user-module/use-cases/user-get-activity-stats.usecase.ts",
  "user-module/use-cases/user-get-global-ranking.usecase.ts",
  "user-module/use-cases/user-get-profile.usecase.ts",
  "user-module/use-cases/user-get-upload-avatar-url.usecase.ts",
  "user-module/use-cases/user-impulse.usecase.ts",
  "user-module/use-cases/user-module-create.usecase.ts",
  "user-module/use-cases/user-push-token-update.usecase.ts",
  "user-module/use-cases/user-request-account-deletion.usecase.ts",
  "user-module/use-cases/user-unit-history.usecase.ts",
  "user-module/use-cases/user-update-onboarding-preferences.usecase.ts",
  "user-module/use-cases/user-update-profile.usecase.ts",
  "user-module/use-cases/user-update-push-token.usecase.ts",
] as const;

describe("API use case contract", () => {
  it("declares ApiResponse as the handle return type", async () => {
    for (const relativePath of apiUseCases) {
      const source = await Bun.file(
        join(import.meta.dir, "..", "modules", relativePath)
      ).text();

      expect(source, relativePath).toMatch(
        /(?:async|public async)\s+handle[\s\S]*?Promise<ApiResponse/,
      );
    }
  });
});
