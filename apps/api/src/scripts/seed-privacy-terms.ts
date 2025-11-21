import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { privacyTermsSeed } from "../seeds/privacy-terms.seed.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    await privacyTermsSeed();
    console.log("✅ Privacy terms seed completed");
  } catch (e) {
    console.error("❌ Error seeding privacy terms:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
