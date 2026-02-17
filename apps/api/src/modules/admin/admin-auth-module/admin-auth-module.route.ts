import { Hono } from "hono";
import { adminAuthMiddleware } from "../../../application/middlewares/admin-auth.middleware.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { AdminAuthModuleController } from "./admin-auth-module.controller.ts";
import {
  AdminAuthLoginValidationSchema,
  AdminAuthRequestCodeValidationSchema,
} from "./admin-auth-module.validation.ts";

export const adminAuthModuleRoute = new Hono();
const controller = new AdminAuthModuleController();

adminAuthModuleRoute.get(
  "/me",
  adminAuthMiddleware,
  controller.me.bind(controller)
);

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

adminAuthModuleRoute.post("/logout", controller.logout.bind(controller));
