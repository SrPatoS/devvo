import { Hono } from "hono";
import { adminAuthMiddleware } from "../../../application/middlewares/admin-auth.middleware.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { PostAdminModuleController } from "./post-admin-module.controller.ts";

import {
  BlogPostCreateValidationSchema,
  BlogPostUpdateValidationSchema,
} from "./post-admin-module.validation.ts";

export const postAdminModuleRoute = new Hono();

// Lazy initialization - só cria quando a rota for chamada
const getController = () => new PostAdminModuleController();

postAdminModuleRoute.post(
  "/ai/generate",
  adminAuthMiddleware,
  (c) => getController().generateAI(c)
);

postAdminModuleRoute.get(
  "/post",
  adminAuthMiddleware,
  (c) => getController().list(c)
);
postAdminModuleRoute.get(
  "/post/:id",
  adminAuthMiddleware,
  (c) => getController().getById(c)
);

postAdminModuleRoute.post(
  "/post",
  adminAuthMiddleware,
  validationMiddleware(BlogPostCreateValidationSchema),
  (c) => getController().create(c)
);

postAdminModuleRoute.put(
  "/post/:id",
  adminAuthMiddleware,
  validationMiddleware(BlogPostUpdateValidationSchema),
  (c) => getController().update(c)
);
