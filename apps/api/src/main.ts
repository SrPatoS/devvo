import { Hono } from "hono";
import z from "zod";
import { pt } from "zod/v4/locales";
import { apiKeyMiddleware } from "./application/middlewares/api-key.middleware.ts";
import { errorMiddleware } from "./application/middlewares/error.middleware.ts";
import { configureScheduled } from "./application/node-cron/node-cron.ts";
import { environment } from "./environment.ts";
import { logger } from "./logger.ts";
import { providers } from "./providers/provider.ts";
import { route } from "./route.ts";
import { seedModules } from "./seeds/unit.seed.ts";

const main = async () => {
  z.config(pt());
  const server = new Hono();
  errorMiddleware(server);
  server.use(apiKeyMiddleware);

  await Promise.all(
    providers.map((provider) => {
      return provider.awake();
    })
  );

  configureScheduled();

  server.route("/", route);

  server.get("/ping", (c) => c.json({ success: true }));
  await seedModules()
  process.on("exit", async () => {
    await Promise.all(
      providers.map((provider) => {
        return provider.destroy();
      })
    );
  });

  logger.info(
    `Server running at http://${environment.host}:${environment.port}`
  );

  return server;
};

Bun.serve({
  port: environment.port,
  hostname: environment.host,
  fetch: (await main()).fetch,
  idleTimeout: environment.bunIdleTimeout,
});
