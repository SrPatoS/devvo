import {
  type UserLeagueModule,
  UserLeagueModuleModel,
} from "../modules/user-league-module/user-league-module.schema.ts";

export async function leagueSeed() {
  const userLeagueList: UserLeagueModule[] = [
    { title: "Terminal", minXp: 0, maxXp: 999 },
    { title: "Debug", minXp: 1000, maxXp: 2499 },
    { title: "Compile", minXp: 2500, maxXp: 4999 },
    { title: "Deploy", minXp: 5000, maxXp: 9999 },
    { title: "Root", minXp: 10000, maxXp: Infinity },
  ];

  await Promise.all(
    userLeagueList.map(async (league) => {
      await UserLeagueModuleModel.create(league);
    })
  );
}
