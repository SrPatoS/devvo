import { errorMiddleware } from "./application/middlewares/error.middleware.ts";
import { environment } from "./environment.ts";
import { providers } from "./providers/provider.ts";
import { logger } from "./logger.ts";
import { route } from "./route.ts";
import { Hono } from "hono";
import { apiKeyMiddleware } from "./application/middlewares/api-key.middleware.ts";

const main = async () => {
  const server = new Hono();
  errorMiddleware(server);
  server.use(apiKeyMiddleware);

  await Promise.all(
    providers.map((provider) => {
      return provider.awake();
    })
  );

  server.route("/", route);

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
});
