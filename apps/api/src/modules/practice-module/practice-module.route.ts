import { Hono } from "hono";
import { PracticeModuleController } from "./practice-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { PracticeExampleValidationSchema } from "./practice-module.validation.ts";

export const practiceModuleRoute = new Hono();
const controller = new PracticeModuleController();

practiceModuleRoute.post(
  "/example",
  validationMiddleware(PracticeExampleValidationSchema),
  controller.example.bind(controller)
);
