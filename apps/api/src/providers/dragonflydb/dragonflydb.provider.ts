import Redis from "ioredis";
import { environment } from "../../environment.ts";
import { logger } from "../../logger.ts";
import type { IProvider } from "../provider.ts";

export class DragonflyDbProvider implements IProvider {
  client!: Redis;
  async awake() {
    this.client = new Redis({
      host: environment.dragonflyHost,
      port: environment.dragonflyPort,
      password: environment.dragonflyPassword,
    });

    this.client.on("connect", async () => {
      logger.info("DragonflyDB connected");
    });
  }

  async destroy() {
    await this.client.quit();
    logger.info("DragonflyDB disconnected");
  }
}
