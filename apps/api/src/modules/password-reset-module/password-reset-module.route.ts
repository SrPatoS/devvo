import { Hono } from "hono";
import { PasswordResetModuleController } from "./password-reset-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { PasswordResetExampleValidationSchema } from "./password-reset-module.validation.ts";

export const passwordResetModuleRoute = new Hono();
const controller = new PasswordResetModuleController();

passwordResetModuleRoute.post(
  "/example",
  validationMiddleware(PasswordResetExampleValidationSchema),
  controller.example.bind(controller)
);
