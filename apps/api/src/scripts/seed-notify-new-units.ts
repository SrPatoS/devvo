import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { seedNewUnitsNotification } from "../seeds/new-units-notification.seed.ts";

const mongodb = new MongodbProvider();
const dryRun = Bun.argv.includes("--dry-run");

try {
  await mongodb.awake();
  await seedNewUnitsNotification({ dryRun });
} finally {
  await mongodb.destroy();
}
