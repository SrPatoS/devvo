import { Hono } from "hono";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { AdminAuthModuleController } from "./admin-auth-module.controller.ts";
import {
  AdminAuthLoginValidationSchema,
  AdminAuthRequestCodeValidationSchema,
} from "./admin-auth-module.validation.ts";

export const adminAuthModuleRoute = new Hono();
const controller = new AdminAuthModuleController();

adminAuthModuleRoute.post(
  "/login",
  validationMiddleware(AdminAuthLoginValidationSchema),
  controller.login.bind(controller)
);

adminAuthModuleRoute.post(
  "/request-code",
  validationMiddleware(AdminAuthRequestCodeValidationSchema),
  controller.requestCode.bind(controller)
);

