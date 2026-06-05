import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { tccSurveyNotificationSeed } from "../seeds/tcc-survey-notification.seed.ts";

const run = async () => {
  console.log("Connecting to DB...");
  const mongodbProvider = new MongodbProvider();
  await mongodbProvider.awake();

  try {
    await tccSurveyNotificationSeed();
    console.log("✅ TCC survey notification seed completed");
  } catch (error) {
    console.error("❌ TCC survey notification seed failed", error);
  } finally {
    await mongodbProvider.destroy();
    process.exit(0);
  }
};

run();
