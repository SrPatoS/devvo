import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { seedMockModules } from "../seeds/unit-mock.seed.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    await seedMockModules();
    console.log("✅ Mock unit seed completed");
  } catch (e) {
    console.error("❌ Error seeding mock units:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
