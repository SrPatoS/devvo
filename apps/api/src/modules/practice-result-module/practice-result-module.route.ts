import { Hono } from "hono";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { PracticeResultModuleController } from "./practice-result-module.controller.ts";
import { PracticeResultValidationSchema } from "./practice-result-module.validation.ts";

export const practiceResultModuleRoute = new Hono();
const controller = new PracticeResultModuleController();

practiceResultModuleRoute.post(
  "/complete",
  validationMiddleware(PracticeResultValidationSchema),
  controller.create.bind(controller)
);
practiceResultModuleRoute.get(
  "/indicators",
  controller.indicators.bind(controller)
);
