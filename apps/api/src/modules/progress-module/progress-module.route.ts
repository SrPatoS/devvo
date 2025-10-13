import { Hono } from "hono";
import { ProgressModuleController } from "./progress-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { ProgressExampleValidationSchema } from "./progress-module.validation.ts";

export const progressModuleRoute = new Hono();
const controller = new ProgressModuleController();

progressModuleRoute.post(
  "/example",
  validationMiddleware(ProgressExampleValidationSchema),
  controller.example.bind(controller)
);
