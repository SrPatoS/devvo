import { Hono } from "hono";
import { authMiddleware } from "./application/middlewares/auth.middleware.ts";
import { authModuleRoute } from "./modules/auth-module/auth-module.route.ts";
import { betaTestModuleRoute } from "./modules/beta-test-module/beta-test-module.route.ts";
import { errorReportModuleRoute } from "./modules/error-report-module/error-report-module.route.ts";
import { friendshipModuleRoute } from "./modules/friendship-module/friendship-module.route.ts";
import { leagueBucketModuleRoute } from "./modules/league-bucket-module/league-bucket-module.route.ts";
import { lessonModuleRoute } from "./modules/lesson-module/lesson-module.route.ts";
import { passwordResetModuleRoute } from "./modules/password-reset-module/password-reset-module.route.ts";
import { practiceModuleRoute } from "./modules/practice-module/practice-module.route.ts";
import { practiceResultModuleRoute } from "./modules/practice-result-module/practice-result-module.route.ts";
import { privacyTermsRoute } from "./modules/privacy-terms/privacy-terms.route.ts";
import { referenceModuleRoute } from "./modules/reference-module/reference-module.route.ts";
import { sandboxModuleRoute } from "./modules/sandbox-module/sandbox-module.route.ts";
import { unitModuleRoute } from "./modules/unit-module/unit-module.route.ts";
import { userAchievementsModuleRoute } from "./modules/user-achievements-module/user-achievements-module.route.ts";
import { userLevelModuleRoute } from "./modules/user-level-module/user-level-module.route.ts";
import { userModuleRoute } from "./modules/user-module/user-module.route.ts";

export const route = new Hono();

route.route("/user", userModuleRoute);
route.route("/auth", authModuleRoute);
route.route("/password-reset", passwordResetModuleRoute);
route.route("/reference", referenceModuleRoute);
route.route("/privacy-terms", privacyTermsRoute);
route.route("/beta-test", betaTestModuleRoute);

route.use(authMiddleware);
route.route("/unit", unitModuleRoute);
route.route("/error-report", errorReportModuleRoute);
route.route("/practice-result", practiceResultModuleRoute);
route.route("/user-level", userLevelModuleRoute);
route.route("/lesson", lessonModuleRoute);
route.route("/practice", practiceModuleRoute);
route.route("/league", leagueBucketModuleRoute);
route.route("/user-achievements", userAchievementsModuleRoute);
route.route("/friendship", friendshipModuleRoute);
route.route("/sandbox", sandboxModuleRoute);
