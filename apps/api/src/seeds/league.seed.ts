import {
  type UserLeagueModule,
  UserLeagueModuleModel,
} from "../modules/user-league-module/user-league-module.schema.ts";

export async function leagueSeed() {
  const userLeagueList: UserLeagueModule[] = [
    { title: "Terminal", minXp: 0, maxXp: 999, order: 1 },
    { title: "Debug", minXp: 1000, maxXp: 2499, order: 2 },
    { title: "Compile", minXp: 2500, maxXp: 4999, order: 3 },
    { title: "Deploy", minXp: 5000, maxXp: 9999, order: 4 },
    { title: "Root", minXp: 10000, maxXp: Infinity, order: 5 },
  ];

  await Promise.all(
    userLeagueList.map(async (league) => {
      await UserLeagueModuleModel.updateOne(
        { title: league.title },
        { $set: league },
        { upsert: true }
      );
    })
  );
}
