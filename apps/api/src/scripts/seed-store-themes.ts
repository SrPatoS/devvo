import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { storeThemeMetadataSeed } from "../seeds/store-theme-metadata.seed.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    await storeThemeMetadataSeed();
    console.log("✅ Store themes seed completed");
  } catch (e) {
    console.error("❌ Error seeding store themes:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
