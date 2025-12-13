import Redis from "ioredis";
import RedisMemoryServer from "redis-memory-server";
import { environment } from "../../environment.ts";
import { logger } from "../../logger.ts";
import type { IProvider } from "../provider.ts";

export class DragonflyDbProvider implements IProvider {
  static instance: DragonflyDbProvider;
  client!: Redis;
  private test?: RedisMemoryServer;

  constructor() {
    if (!DragonflyDbProvider.instance) {
      DragonflyDbProvider.instance = this;
    }

    if (environment.isTest) {
      this.test = new RedisMemoryServer();
    }
  }

  async awake() {
    this.client = new Redis({
      host: environment.isTest
        ? await this.test!.getHost()
        : environment.dragonflyHost,
      port: environment.isTest
        ? await this.test!.getPort()
        : environment.dragonflyPort,
      password: environment.dragonflyPassword,
    });

    this.client.on("connect", async () => {
      logger.info(`DragonflyDB connected [${environment.nodeEnv}]`);
    });
  }

  async destroy() {
    await this.client.quit();
    logger.info("DragonflyDB disconnected");
  }

  static getInstance() {
    return DragonflyDbProvider.instance;
  }
}
