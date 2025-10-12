import { Hono } from "hono";
import { UnitReportModuleController } from "./unit-report-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UnitReportExampleValidationSchema } from "./unit-report-module.validation.ts";

export const unitReportModuleRoute = new Hono();
const controller = new UnitReportModuleController();

unitReportModuleRoute.post(
  "/example",
  validationMiddleware(UnitReportExampleValidationSchema),
  controller.example.bind(controller)
);
