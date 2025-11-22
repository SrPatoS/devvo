import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { leagueSeed } from "../seeds/league.seed.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    await leagueSeed();
    console.log("✅ League seed completed");
  } catch (e) {
    console.error("❌ Error seeding leagues:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
