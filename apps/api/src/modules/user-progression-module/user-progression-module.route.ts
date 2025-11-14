import { Hono } from "hono";
import { UserProgressionModuleController } from "./user-progression-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UserProgressionExampleValidationSchema } from "./user-progression-module.validation.ts";

export const userProgressionModuleRoute = new Hono();
const controller = new UserProgressionModuleController();

userProgressionModuleRoute.post(
  "/example",
  validationMiddleware(UserProgressionExampleValidationSchema),
  controller.example.bind(controller)
);
