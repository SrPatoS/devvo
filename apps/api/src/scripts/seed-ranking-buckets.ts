import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { LeagueSeasonModuleModel } from "../modules/league-season-module/league-season-module.schema.ts";
import { LeagueSeasonStartUseCase } from "../modules/league-season-module/use-cases/league-season-start.usecase.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { LeagueBucketJoinUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-join.usecase.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    console.log("Checking for active season...");
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) {
      console.log("No active season found. Creating one...");
      await new LeagueSeasonStartUseCase().handle();
      console.log("✅ Season created.");
    } else {
      console.log(`ℹ️ Active season found: Season ${activeSeason.number}`);
    }

    console.log("Ensuring all users are in a bucket...");
    const users = await UserModuleModel.find({ isActive: true });
    
    let count = 0;
    for (const user of users) {
        await new LeagueBucketJoinUseCase().handle(user._id.toString());
        count++;
        if (count % 100 === 0) console.log(`Processed ${count} users...`);
    }
    console.log(`✅ Finished processing ${count} users.`);

  } catch (e) {
    console.error("❌ Error running seed:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
