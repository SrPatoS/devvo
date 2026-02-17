import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import z from "zod";
import { pt } from "zod/v4/locales";
import { apiKeyMiddleware } from "./application/middlewares/api-key.middleware.ts";
import { errorMiddleware } from "./application/middlewares/error.middleware.ts";
import { metricsMiddleware } from "./application/middlewares/metrics.middleware.ts";
import { register } from "./application/monitoring/metrics.ts";
import { configureScheduled } from "./application/node-cron/node-cron.ts";
import { environment } from "./environment.ts";
import { logger } from "./logger.ts";
import { adminRouter } from "./modules/admin/admin.route.ts";
import { blogRoute } from "./modules/blog/blog.route.ts";
import { providers } from "./providers/provider.ts";
import { route } from "./route.ts";

const main = async () => {
  z.config(pt());
  const server = new Hono();

  server.use(
    "*",
    cors({
      origin: (origin) => {
        if (
          origin === environment.apiAdminFrontEnd ||
          !environment.isProduction
        ) {
          return origin;
        }
        return null;
      },
      allowHeaders: [
        "Content-Type",
        "x-api-key",
        "Authorization",
        "x-xsrf-token",
      ],
      allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
      credentials: true,
      maxAge: 600,
    })
  );

  server.use(
    secureHeaders({
      referrerPolicy: "no-referrer",
      xFrameOptions: "DENY",
      xContentTypeOptions: "nosniff",
      strictTransportSecurity: "max-age=63072000; includeSubDomains; preload",
      contentSecurityPolicy: {
        defaultSrc: ["'none'"],
      },
      xXssProtection: "1",
    })
  );

  errorMiddleware(server);

  server.route("/module/blog", blogRoute);

  server.use(apiKeyMiddleware);
  server.use(metricsMiddleware);

  await Promise.all(
    providers.map((provider) => {
      return provider.awake();
    })
  );

  configureScheduled();

  server.get("/ping", (c) => c.json({ success: true }));

  server.get("/metrics", async (c) => {
    c.header("Content-Type", register.contentType);
    return c.text(await register.metrics());
  });

  if (environment.enabledAdminRoutes) {
    server.route("/api/admin", adminRouter);
  }

  server.route("/", route);

  process.on("exit", async () => {
    await Promise.all(
      providers.map((provider) => {
        return provider.destroy();
      })
    );
  });

  logger.info(
    `Server running at http://${environment.host}:${environment.port} [${environment.nodeEnv}]`
  );

  return server;
};

Bun.serve({
  port: environment.port,
  hostname: environment.host,
  fetch: (await main()).fetch,
  idleTimeout: environment.bunIdleTimeout,
});
