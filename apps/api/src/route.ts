import { Hono } from "hono";
import { userModuleRoute } from "./modules/user-module/user-module.route.ts";
import { authModuleRoute } from "./modules/auth-module/auth-module.route.ts";

export const route = new Hono();

route.route("/user", userModuleRoute);
route.route("/auth", authModuleRoute);
