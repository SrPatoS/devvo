import { Hono } from "hono";
import { UserLeagueResetModuleController } from "./user-league-reset-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UserLeagueResetExampleValidationSchema } from "./user-league-reset-module.validation.ts";

export const userLeagueResetModuleRoute = new Hono();
const controller = new UserLeagueResetModuleController();

userLeagueResetModuleRoute.post(
  "/example",
  validationMiddleware(UserLeagueResetExampleValidationSchema),
  controller.example.bind(controller)
);
