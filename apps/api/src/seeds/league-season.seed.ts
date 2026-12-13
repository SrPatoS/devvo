import { LeagueBucketJoinUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-join.usecase";
import { LeagueSeasonModuleModel } from "../modules/league-season-module/league-season-module.schema";
import { LeagueSeasonStartUseCase } from "../modules/league-season-module/use-cases/league-season-start.usecase";
import { UserModuleModel } from "../modules/user-module/user-module.schema";

export async function seasonSeed() {
  console.log("Checking for active season...");
  const activeSeason = await LeagueSeasonModuleModel.findOne({ isActive: true });

  if (!activeSeason) {
    await new LeagueSeasonStartUseCase().handle();
    console.log("Season created.");
  } else {
    console.log(`Active season found: Season ${activeSeason.number}`);
  }

  console.log("Ensuring all users are in a bucket...");
  const users = await UserModuleModel.find({ isActive: true });
  const joinLeague = new LeagueBucketJoinUseCase();
  for (const user of users) {
    await joinLeague.handle(user._id.toString());
  }
  console.log(`Finished processing ${users.length} users.`);
}
