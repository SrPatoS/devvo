import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { seedMockModules } from "../seeds/unit-mock.seed.ts";

const mongodb = new MongodbProvider();

try {
  await mongodb.awake();
  await seedMockModules();
} finally {
  await mongodb.destroy();
}
