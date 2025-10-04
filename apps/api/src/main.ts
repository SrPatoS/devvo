import Elysia from "elysia";
import { environment } from "./environment.ts";
import { logger } from "./logger.ts";
import { providers } from "./providers/provider.ts";

const main = async () => {
  const server = new Elysia();

  await Promise.all(
    providers.map((provider) => {
      return provider.awake();
    })
  );

  server.listen(environment.port, () => {
    logger.info(
      `Server running at http://${environment.host}:${environment.port}`
    );
  });

  server
    .onRequest(({ request }) => {
      logger.info({ url: request.url, method: request.method }, "Request");
    })
    .get("/", () => "Hello World");

  process.on("exit", async () => {
    await Promise.all(
      providers.map((provider) => {
        return provider.destroy();
      })
    );
  });
};

main();
