import { Hono } from "hono";
import { AdminLessonModuleController } from "./admin-lesson-module.controller.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { AdminLessonCreateValidationSchema, AdminLessonUpdateValidationSchema } from "./admin-lesson-module.validation.ts";

export const adminLessonModuleRoute = new Hono();
const controller = new AdminLessonModuleController();

// GET /admin/lesson/by-unit/:unitId
adminLessonModuleRoute.get("/by-unit/:unitId", controller.read.bind(controller));

adminLessonModuleRoute.post(
  "/",
  validationMiddleware(AdminLessonCreateValidationSchema),
  controller.create.bind(controller)
);

adminLessonModuleRoute.put(
  "/:id",
  validationMiddleware(AdminLessonUpdateValidationSchema),
  controller.update.bind(controller)
);

adminLessonModuleRoute.delete("/:id", controller.delete.bind(controller));
