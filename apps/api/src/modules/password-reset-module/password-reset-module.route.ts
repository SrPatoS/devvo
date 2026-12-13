import { Hono } from "hono";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { PasswordResetModuleController } from "./password-reset-module.controller.ts";
import {
  PasswordResetSchema,
  PasswordResetSendCodeSchema,
} from "./password-reset-module.validation.ts";

export const passwordResetModuleRoute = new Hono();
const controller = new PasswordResetModuleController();

passwordResetModuleRoute.post(
  "/code",
  validationMiddleware(PasswordResetSendCodeSchema),
  controller.sendCode.bind(controller)
);

passwordResetModuleRoute.post(
  "/reset",
  validationMiddleware(PasswordResetSchema),
  controller.resetPassword.bind(controller)
);
