import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { tccSurveyEmailSeed } from "../seeds/tcc-survey-email.seed.ts";

const run = async () => {
  console.log("Connecting to DB...");
  const mongodbProvider = new MongodbProvider();
  await mongodbProvider.awake();

  try {
    await tccSurveyEmailSeed(process.env.TARGET_EMAIL);
    console.log("✅ TCC survey email seed completed");
  } catch (error) {
    console.error("❌ TCC survey email seed failed", error);
  } finally {
    await mongodbProvider.destroy();
    process.exit(0);
  }
};

run();
