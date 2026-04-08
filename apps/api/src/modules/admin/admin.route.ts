import { Hono } from "hono";
import { adminAuthMiddleware } from "../../application/middlewares/admin-auth.middleware.ts";
import { adminAuthModuleRoute } from "./admin-auth-module/admin-auth-module.route.ts";
import { adminDashboardModuleRoute } from "./admin-dashboard-module/admin-dashboard-module.route.ts";
import { adminUnitModuleRoute } from "./admin-unit-module/admin-unit-module.route.ts";
import { adminLessonModuleRoute } from "./admin-lesson-module/admin-lesson-module.route.ts";
import { adminPracticeModuleRoute } from "./admin-practice-module/admin-practice-module.route.ts";
import { adminLeagueModuleRoute } from "./admin-league-module/admin-league-module.route.ts";
import { languageModuleRoute } from "../language-module/language-module.route.ts";

export const adminRouter = new Hono();

adminRouter.route("/auth", adminAuthModuleRoute);

adminRouter.use("*", adminAuthMiddleware);

adminRouter.route("/dashboard", adminDashboardModuleRoute);
adminRouter.route("/unit", adminUnitModuleRoute);
adminRouter.route("/lesson", adminLessonModuleRoute);
adminRouter.route("/practice", adminPracticeModuleRoute);
adminRouter.route("/league", adminLeagueModuleRoute);
adminRouter.route("/language", languageModuleRoute);
