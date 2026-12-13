import { useQuery } from "@tanstack/react-query";

import { environment } from "@/environment/environment";
import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface LeaderboardEntry {
  userId: string;
  name: string;
  profilePicture: string;
  xp: number;
  rank: number;
}

export interface LeaderboardResponse {
  league: string;
  seasonEndsAt: string;
  ranking: LeaderboardEntry[];
  userRank: number;
  promotionCutoff: number;
  demotionCutoff: number;
  userTotalXp?: number;
  nextLeagueMinXp?: number;
  currentLeagueMaxXp?: number;
}

async function fetchLeaderboard(): Promise<LeaderboardResponse> {
  const response = await api.get<ApiResponseType<LeaderboardResponse>>(
    "/league/leaderboard",
  );
  return unwrapApiResponse(response.data);
}

export function useLeaderboard() {
  return useQuery({
    queryKey: [`${environment.queryVersion}-leaderboard-data`],
    queryFn: fetchLeaderboard,
    staleTime: 1000 * 30, // 30 seconds - leaderboard updates frequently
  });
}
