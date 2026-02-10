import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { seedModules } from "../seeds/unit.seed.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    await seedModules(5); // Generating 5 modules per track
    console.log("✅ Unit seed completed");
  } catch (e) {
    console.error("❌ Error seeding units:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
