import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { leagueSeed } from "../seeds/league.seed.ts";
import { LeagueSeasonStartUseCase } from "../modules/league-season-module/use-cases/league-season-start.usecase.ts";
import { LeagueSeasonCloseUseCase } from "../modules/league-season-module/use-cases/league-season-close.usecase.ts";
import { LeagueBucketJoinUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-join.usecase.ts";
import { LeagueBucketAddXpUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-add-xp.usecase.ts";
import { LeagueBucketGetLeaderboardUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-get-leaderboard.usecase.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { UserLeagueModuleModel } from "../modules/user-league-module/user-league-module.schema.ts";
import { LeagueSeasonModuleModel } from "../modules/league-season-module/league-season-module.schema.ts";
import { LeagueBucketModuleModel } from "../modules/league-bucket-module/league-bucket-module.schema.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    let success = true;
    console.log("Cleaning up old test data...");
    await LeagueSeasonModuleModel.deleteMany({});
    await LeagueBucketModuleModel.deleteMany({});
    await UserModuleModel.deleteMany({ email: { $regex: /test-league-/ } });
    await UserLeagueModuleModel.deleteMany({});

    console.log("Seeding Leagues...");
    await leagueSeed();

    console.log("Starting Season...");
    await new LeagueSeasonStartUseCase().handle();

    // Create Users
    const users = [];
    for (let i = 0; i < 15; i++) {
        const user = await UserModuleModel.create({
            name: `Test User ${i}`,
            email: `test-league-${i}@example.com`,
            password: "password",
            isActive: true,
        });
        users.push(user);
    }

    console.log("Users joining buckets...");
    for (const user of users) {
        await new LeagueBucketJoinUseCase().handle(user._id.toString());
    }

    console.log("Adding XP...");
    // Give different XP to users to create ranking
    // User 0 = 0 XP
    // User 14 = 1400 XP
    for (let i = 0; i < users.length; i++) {
        const xp = i * 100; 
        await new LeagueBucketAddXpUseCase().handle(users[i]!._id.toString(), xp);
    }

    console.log("Verifying Leaderboard...");
    const leaderboard = await new LeagueBucketGetLeaderboardUseCase().handle(users[14]!._id.toString());
    if (leaderboard && leaderboard.userRank === 1 && leaderboard.ranking[0].userId === users[14]!._id.toString()) {
        console.log("SUCCESS: Leaderboard ranking is correct.");
    } else {
        console.error("FAILURE: Leaderboard ranking is incorrect.");
        success = false;
    }

    console.log("Closing Season...");
    await new LeagueSeasonCloseUseCase().handle();

    console.log("Verifying Promotions...");
    // User 14 (Top) should be promoted.
    // User 0 (Bottom) should be demoted (or stay if lowest).
    
    const topUser = await UserModuleModel.findById(users[14]!._id);
    const bottomUser = await UserModuleModel.findById(users[0]!._id);

    console.log(`Top User League: ${topUser?.leagueTitle}`);
    console.log(`Bottom User League: ${bottomUser?.leagueTitle}`);

    // Since everyone started at "Terminal" (lowest), bottom shouldn't drop.
    // Top should move to "Debug".

    if (topUser?.leagueTitle === "Debug") {
        console.log("SUCCESS: Top user promoted!");
    } else {
        console.error("FAILURE: Top user NOT promoted.");
        success = false;
    }

    if (bottomUser?.leagueTitle === "Terminal") {
         console.log("SUCCESS: Bottom user stayed in Terminal!");
    } else {
         console.error("FAILURE: Bottom user moved unexpectedly.");
         success = false;
    }

    if (success) {
        console.log("ALL TESTS PASSED");
    } else {
        console.log("TESTS FAILED");
    }

  } catch (e) {
    console.error("Error:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
