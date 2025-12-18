import { Hono } from "hono";
import { adminAuthMiddleware } from "../application/middlewares/admin-auth.middleware.ts";
import { adminAuthModuleRoute } from "./admin-auth-module/admin-auth-module.route.ts";
import { adminDashboardModuleRoute } from "./admin-dashboard-module/admin-dashboard-module.route.ts";

export const adminRouter = new Hono();

adminRouter.route("/auth", adminAuthModuleRoute);

// Todas as rotas abaixo desta linha exigirão o cookie admin_token
adminRouter.use("*", adminAuthMiddleware);

adminRouter.route("/dashboard", adminDashboardModuleRoute);


