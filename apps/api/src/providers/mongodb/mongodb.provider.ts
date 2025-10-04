import type { IProvider } from "../provider.ts";
import * as mongoose from "mongoose";
import { environment } from "../../environment.ts";
import { logger } from "../../logger.ts";

export class MongodbProvider implements IProvider {
  async awake() {
    await mongoose
      .connect(environment.mongoURI, {
        dbName: environment.dbName,
        autoIndex: !environment.isProduction,
        minPoolSize: 5,
        maxPoolSize: 20,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
      })
      .then(() => {
        logger.info("Connected to MongoDB");
      })
      .catch((err) => {
        logger.error("Failed to connect to MongoDB", err);
      });
  }

  async destroy() {
    await mongoose.disconnect().then(() => {
      logger.info("Disconnected from MongoDB");
    });
  }
}
