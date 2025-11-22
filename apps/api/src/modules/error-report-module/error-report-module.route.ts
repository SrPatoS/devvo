import { Hono } from "hono";
import { ErrorReportModuleController } from "./error-report-module.controller.ts";

const errorReportModuleRoute = new Hono();
const controller = new ErrorReportModuleController();

errorReportModuleRoute.post("/", (c) => controller.report(c));

export { errorReportModuleRoute };
