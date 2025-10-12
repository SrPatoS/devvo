import { Hono } from "hono";
import { UnitModuleController } from "./unit-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UnitExampleValidationSchema } from "./unit-module.validation.ts";

export const unitModuleRoute = new Hono();
const controller = new UnitModuleController();

unitModuleRoute.post(
  "/example",
  validationMiddleware(UnitExampleValidationSchema),
  controller.example.bind(controller)
);
