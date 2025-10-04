import { uuid } from "./application/helper/uuid.helper.ts";

export const environment = {
  port: parseInt(process.env.PORT ?? "3000"),
  host: process.env.HOST ?? "localhost",
  mongoURI: process.env.MONGO_URI ?? "mongodb://localhost",
  dbName: process.env.DB_NAME ?? "test",
  isProduction: process.env.NODE_ENV === "production",
  dragonflyHost: process.env.DRAGONFLY_HOST ?? "localhost",
  dragonflyPort: parseInt(process.env.DRAGONFLY_PORT ?? "6379"),
  dragonflyPassword: process.env.DRAGONFLY_PASSWORD ?? undefined,
  apiKey: process.env.API_KEY ?? uuid(),
};
