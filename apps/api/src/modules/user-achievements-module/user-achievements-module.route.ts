import { Hono } from "hono";
import { UserAchievementsModuleController } from "./user-achievements-module.controller.ts";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";

export const userAchievementsModuleRoute = new Hono();
const controller = new UserAchievementsModuleController();

userAchievementsModuleRoute.get(
  "/",
  authMiddleware,
  controller.getUserAchievements.bind(controller)
);
