import { Hono } from "hono";
import { DailyMessageModuleController } from "./daily-message-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { DailyMessageExampleValidationSchema } from "./daily-message-module.validation.ts";

export const dailyMessageModuleRoute = new Hono();
const controller = new DailyMessageModuleController();

dailyMessageModuleRoute.post(
  "/example",
  validationMiddleware(DailyMessageExampleValidationSchema),
  controller.example.bind(controller)
);
