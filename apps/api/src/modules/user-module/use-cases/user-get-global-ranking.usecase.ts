import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export interface GlobalLeaderboardEntry {
  userId: string;
  name: string;
  profilePicture: string | null;
  xp: number;
  level: number;
  rank: number;
  isCurrentUser: boolean;
}

export class UserGetGlobalRankingUseCase {
  public async handle(
    currentUserId: string
  ): Promise<ApiResponse<GlobalLeaderboardEntry[]>> {
    // Busca até os top 100 usuários ordenados de forma global por Level e na sequência por XP
    const topUsers = await UserModuleModel.find({ isActive: true })
      .select("_id name profilePicture level xp")
      .sort({ level: -1, xp: -1 })
      .limit(100)
      .lean();

    const ranking: GlobalLeaderboardEntry[] = topUsers.map((user, index) => ({
      userId: user._id.toString(),
      name: user.name,
      profilePicture: user.profilePicture || null,
      level: user.level || 1,
      xp: user.xp || 0,
      rank: index + 1,
      isCurrentUser: user._id.toString() === currentUserId,
    }));

    // Verifica se o usuário atual está no top 100
    const isUserInTop100 = ranking.some(
      (entry) => entry.userId === currentUserId
    );

    // Se ele não estiver, anexa ele no final da lista com o rank real dele
    if (!isUserInTop100) {
      const currentUser = await UserModuleModel.findById(currentUserId)
        .select("_id name profilePicture level xp")
        .lean();

      if (currentUser) {
        // Conta quantos usuários têm um level e xp combinados maiores
        const rankInfo = await UserModuleModel.countDocuments({
          isActive: true,
          $or: [
            { level: { $gt: currentUser.level || 1 } },
            { 
              level: currentUser.level || 1, 
              xp: { $gt: currentUser.xp || 0 } 
            }
          ]
        });

        ranking.push({
          userId: currentUser._id.toString(),
          name: currentUser.name,
          profilePicture: currentUser.profilePicture || null,
          level: currentUser.level || 1,
          xp: currentUser.xp || 0,
          rank: rankInfo + 1,
          isCurrentUser: true,
        });
      }
    }

    return { success: true, data: ranking };
  }
}
