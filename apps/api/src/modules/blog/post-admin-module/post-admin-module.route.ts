import { Hono } from "hono";
import { adminAuthMiddleware } from "../../../application/middlewares/admin-auth.middleware.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { PostAdminModuleController } from "./post-admin-module.controller.ts";

import {
  BlogPostCreateValidationSchema,
  BlogPostUpdateValidationSchema,
} from "./post-admin-module.validation.ts";

export const postAdminModuleRoute = new Hono();
const controller = new PostAdminModuleController();

postAdminModuleRoute.post(
  "/ai/generate",
  adminAuthMiddleware,
  controller.generateAI.bind(controller)
);

postAdminModuleRoute.get(
  "/post",
  adminAuthMiddleware,
  controller.list.bind(controller)
);
postAdminModuleRoute.get(
  "/post/:id",
  adminAuthMiddleware,
  controller.getById.bind(controller)
);

postAdminModuleRoute.post(
  "/post",
  adminAuthMiddleware,
  validationMiddleware(BlogPostCreateValidationSchema),
  controller.create.bind(controller)
);

postAdminModuleRoute.put(
  "/post/:id",
  adminAuthMiddleware,
  validationMiddleware(BlogPostUpdateValidationSchema),
  controller.update.bind(controller)
);

postAdminModuleRoute.delete("/post/:id", controller.delete.bind(controller));
