import { providers } from "../providers/provider.ts";
import { bannerSeed } from "../seeds/banner.seed.ts";

const run = async () => {
  console.log("Connecting to DB...");
  await Promise.all(providers.map((p) => p.awake()));

  try {
    await bannerSeed();
    console.log("✅ Banner seed completed");
  } catch (error) {
    console.error("❌ Banner seed failed", error);
  } finally {
    await Promise.all(providers.map((p) => p.destroy()));
    process.exit(0);
  }
};

run();
