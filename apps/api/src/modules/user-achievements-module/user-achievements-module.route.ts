import { Hono } from "hono";
import { UserAchievementsModuleController } from "./user-achievements-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UserAchievementsExampleValidationSchema } from "./user-achievements-module.validation.ts";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";

export const userAchievementsModuleRoute = new Hono();
const controller = new UserAchievementsModuleController();

userAchievementsModuleRoute.post(
  "/example",
  validationMiddleware(UserAchievementsExampleValidationSchema),
  controller.example.bind(controller)
);

userAchievementsModuleRoute.get(
  "/",
  authMiddleware,
  controller.getUserAchievements.bind(controller)
);
