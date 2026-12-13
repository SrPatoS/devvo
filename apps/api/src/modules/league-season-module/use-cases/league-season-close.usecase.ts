import { LeagueBucketModuleModel } from "../../league-bucket-module/league-bucket-module.schema.ts";
import { UserLeagueModuleModel } from "../../user-league-module/user-league-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { LeagueSeasonModuleModel } from "../league-season-module.schema.ts";

export class LeagueSeasonCloseUseCase {
  async handle() {
    // 1. Find Active Season
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (!activeSeason) {
      console.log("No active season to close.");
      return;
    }

    // 2. Mark as inactive
    activeSeason.isActive = false;
    await activeSeason.save();

    // 3. Get all Leagues to know the order
    const leagues = await UserLeagueModuleModel.find().sort({ order: 1 });
    const leagueMap = new Map(leagues.map((l) => [l._id.toString(), l]));

    // 4. Process all buckets for this season
    // We can do this in batches if there are many buckets, but for now we'll iterate cursor
    const cursor = LeagueBucketModuleModel.find({
      seasonId: activeSeason._id.toString(),
      isProcessed: false,
    }).cursor();

    for await (const bucket of cursor) {
      // Sort users by XP descending
      bucket.users.sort((a, b) => b.xp - a.xp);

      // Assign ranks
      bucket.users.forEach((u, index) => {
        u.rank = index + 1;
      });

      // Save sorted bucket with ranks
      bucket.isProcessed = true;
      await bucket.save();

      // Determine Promotions/Demotions
      const currentLeague = leagueMap.get(bucket.leagueId);
      if (!currentLeague) continue;

      const nextLeague = leagues.find(
        (l) => l.order === currentLeague.order + 1
      );
      const prevLeague = leagues.find(
        (l) => l.order === currentLeague.order - 1
      );

      const promoteCount = 5;
      const demoteCount = 5;

      const usersToUpdate: {
        userId: string;
        newLeagueId: string;
        newLeagueTitle: string;
      }[] = [];

      for (let i = 0; i < bucket.users.length; i++) {
        const userEntry = bucket.users[i];
        const rank = i + 1;

        // Promote
        if (rank <= promoteCount && nextLeague) {
          usersToUpdate.push({
            userId: userEntry!.userId,
            newLeagueId: nextLeague._id.toString(),
            newLeagueTitle: nextLeague.title,
          });
        }
        // Demote
        else if (
          rank > bucket.users.length - demoteCount &&
          prevLeague &&
          bucket.users.length > promoteCount + demoteCount // Only demote if bucket is big enough? Or always?
          // Let's stick to simple rule: Bottom 5 demote, unless in lowest league.
        ) {
          usersToUpdate.push({
            userId: userEntry!.userId,
            newLeagueId: prevLeague._id.toString(),
            newLeagueTitle: prevLeague.title,
          });
        }
      }

      // Bulk update users
      if (usersToUpdate.length > 0) {
        await Promise.all(
          usersToUpdate.map((u) =>
            UserModuleModel.updateOne(
              { _id: u.userId },
              {
                $set: {
                  leagueId: u.newLeagueId,
                  leagueTitle: u.newLeagueTitle,
                },
              }
            )
          )
        );
      }
    }
  }
}
