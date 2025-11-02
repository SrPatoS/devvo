import { Hono } from "hono";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { AuthModuleController } from "./auth-module.controller.ts";
import {
  AuthLoginValidationSchema,
  AuthLogoutValidationSchema,
  AuthRefreshValidationSchema,
  GoogleAuthValidationSchema,
} from "./auth-module.validation.ts";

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

authModuleRoute.post(
  "/google-auth",
  validationMiddleware(GoogleAuthValidationSchema),
  controller.googleAuth.bind(controller)
);
