import { Hono } from "hono";
import { postModuleRoute } from "./post-module/post-module.route.ts";
import { imageModuleRoute } from "./image-module/image-module.route.ts";
import { newsletterModuleRoute } from "./newsletter-module/newsletter-module.route.ts";

export const blogRoute = new Hono();

blogRoute.route("/post", postModuleRoute);
blogRoute.route("/image", imageModuleRoute);
blogRoute.route("/newsletter", newsletterModuleRoute);
