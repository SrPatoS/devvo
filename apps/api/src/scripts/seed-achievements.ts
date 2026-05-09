import { providers } from "../providers/provider.ts";
import { achievementSeed } from "../seeds/achievement.seed.ts";

const run = async () => {
  console.log("Connecting to DB...");
  await Promise.all(providers.map((p) => p.awake()));

  try {
    await achievementSeed();
    console.log("✅ Achievement seed completed");
  } catch (error) {
    console.error("❌ Achievement seed failed", error);
  } finally {
    await Promise.all(providers.map((p) => p.destroy()));
    process.exit(0);
  }
};

run();
