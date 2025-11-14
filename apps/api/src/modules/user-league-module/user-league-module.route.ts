import { Hono } from "hono";
import { UserLeagueModuleController } from "./user-league-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UserLeagueExampleValidationSchema } from "./user-league-module.validation.ts";

export const userLeagueModuleRoute = new Hono();
const controller = new UserLeagueModuleController();

userLeagueModuleRoute.post(
  "/example",
  validationMiddleware(UserLeagueExampleValidationSchema),
  controller.example.bind(controller)
);
