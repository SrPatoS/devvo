import { Hono } from "hono";
import { AuthModuleController } from "./auth-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import {
  AuthLoginValidationSchema,
  AuthLogoutValidationSchema,
  AuthRefreshValidationSchema,
} from "./auth-module.validation.ts";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";

export const authModuleRoute = new Hono();
const controller = new AuthModuleController();

authModuleRoute.post(
  "/login",
  validationMiddleware(AuthLoginValidationSchema),
  controller.login.bind(controller)
);

authModuleRoute.post(
  "/refresh-token",
  validationMiddleware(AuthRefreshValidationSchema),
  controller.refreshToken.bind(controller)
);

authModuleRoute.post(
  "/logout",
  authMiddleware,
  validationMiddleware(AuthLogoutValidationSchema),
  controller.logout.bind(controller)
);

authModuleRoute.get(
  "/session",
  authMiddleware,
  controller.session.bind(controller)
);
