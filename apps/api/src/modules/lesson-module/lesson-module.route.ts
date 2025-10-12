import { Hono } from "hono";
import { LessonModuleController } from "./lesson-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { LessonExampleValidationSchema } from "./lesson-module.validation.ts";

export const lessonModuleRoute = new Hono();
const controller = new LessonModuleController();

lessonModuleRoute.post(
  "/example",
  validationMiddleware(LessonExampleValidationSchema),
  controller.example.bind(controller)
);
