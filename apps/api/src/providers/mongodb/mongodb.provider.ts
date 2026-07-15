import { MongoMemoryServer } from "mongodb-memory-server";
import * as mongoose from "mongoose";
import { environment } from "../../environment.ts";
import { logger } from "../../logger.ts";
import type { IProvider } from "../provider.ts";

export class MongodbProvider implements IProvider {
  private memoryServer!: MongoMemoryServer;

  async awake() {
    if (environment.isTest) {
      this.memoryServer = await MongoMemoryServer.create();
    }

    const mongoURI = environment.isTest
      ? this.memoryServer.getUri()
      : environment.mongoURI;

    await mongoose
      .connect(mongoURI, {
        dbName: environment.dbName,
        autoIndex: !environment.isProduction,
        minPoolSize: 5,
        maxPoolSize: 20,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
      })
      .then(() => {
        logger.info(`Connected to MongoDB [${environment.nodeEnv}]`);
      })
      .catch(() => {
        logger.error("Failed to connect to MongoDB");
      });
  }

  async destroy() {
    await mongoose.disconnect().then(() => {
      logger.info("Disconnected from MongoDB");
    });
    await this.memoryServer?.stop();
  }
}
