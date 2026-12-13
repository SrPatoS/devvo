import type { ApiResponse } from "../../../application/api/application.api.ts";
import { FriendshipModuleModel, FriendshipStatus } from "../friendship-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";

export class FriendshipGetFriendProfileUseCase {
  async handle(userId: string, friendId: string): Promise<ApiResponse> {
    // Check friendship status
    const friendship = await FriendshipModuleModel.findOne({
      $or: [
        { userId, friendId },
        { userId: friendId, friendId: userId },
      ],
    });

    let friendshipStatus: "none" | "friends" | "pending" | "received" = "none";

    if (friendship) {
      if (friendship.status === FriendshipStatus.ACCEPTED) {
        friendshipStatus = "friends";
      } else if (friendship.status === FriendshipStatus.PENDING) {
        friendshipStatus = friendship.userId === userId ? "pending" : "received";
      }
    }

    // Get friend details
    const friend = await UserModuleModel.findById(friendId);
    if (!friend) {
      throw new NotFoundError({ message: "Usuário não encontrado." });
    }

    // Get activity stats
    const dateQuery = QueryHelper.currentTodayRangeQuery();
    const todayResults = await PracticeResultModuleModel.find({
      userId: friendId,
      date: dateQuery,
    });

    const dailyXp = todayResults.reduce((sum, result) => sum + (result.xpEarned || 0), 0);
    const completedPracticesToday = todayResults.filter((r) => r.isCompleted).length;

    // Get weekly activity
    const weekStart = new Date();
    const dayOfWeek = weekStart.getDay();
    const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    weekStart.setDate(weekStart.getDate() + diff);
    weekStart.setHours(0, 0, 0, 0);

    const weeklyActivity = [];
    const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    for (let i = 0; i < 7; i++) {
      const dayStart = new Date(weekStart);
      dayStart.setDate(weekStart.getDate() + i);
      dayStart.setHours(0, 0, 0, 0);

      const dayEnd = new Date(dayStart);
      dayEnd.setHours(23, 59, 59, 999);

      const dayResults = await PracticeResultModuleModel.find({
        userId: friendId,
        date: { $gte: dayStart, $lte: dayEnd },
      });

      const dayXp = dayResults.reduce((sum, result) => sum + (result.xpEarned || 0), 0);

      weeklyActivity.push({
        day: daysOfWeek[dayStart.getDay()],
        xp: dayXp,
      });
    }

    const avatarUrl = friend.profilePicture ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(friend.name)}&backgroundColor=7F5AF0`;

    return {
      success: true,
      data: {
        id: friend._id.toString(),
        name: friend.name,
        username: friend.username || null,
        bio: friend.bio || null,
        profilePicture: avatarUrl,
        level: friend.level,
        xp: friend.xp,
        stars: friend.stars,
        points: friend.points || 0,
        levelTitle: friend.levelTitle,
        leagueTitle: friend.leagueTitle,
        interestedLanguages: friend.interestedLanguages || [],
        dailyGoal: friend.dailyGoal || 100,
        friendshipStatus,
        activityStats: {
          dailyXp,
          dailyGoal: friend.dailyGoal || 100,
          dailyChallenge: {
            completed: completedPracticesToday,
            goal: 3,
          },
          weeklyActivity,
        },
      },
    };
  }
}
