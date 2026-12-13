import mongoose from "mongoose";
import { environment } from "../environment.ts";
import { DragonflyDbProvider } from "../providers/dragonflydb/dragonflydb.provider.ts";
import { baseSeed } from "../seeds/base.seed.ts";
import { seedMockModules } from "../seeds/unit-mock.seed.ts";

if (process.env.NODE_ENV !== "development" || environment.dbName !== "devvo-local") {
  throw new Error("O seed local exige NODE_ENV=development e DB_NAME=devvo-local.");
}

await mongoose.connect(environment.mongoURI, { dbName: environment.dbName });
const cache = new DragonflyDbProvider();
await cache.awake();
try {
  await baseSeed();
  await seedMockModules();
} finally {
  await Promise.all([cache.destroy(), mongoose.disconnect()]);
}
