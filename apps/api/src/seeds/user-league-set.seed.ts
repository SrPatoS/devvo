import { UserLeagueScheduled } from "../scheduled/user-league.scheduled.ts";

export async function userLeagueSetSeed() {
  await new UserLeagueScheduled().consumer();
}
