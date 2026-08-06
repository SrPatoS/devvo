import { useQuery } from "@tanstack/react-query";
import { environment } from "@/environment/environment";
import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface GlobalLeaderboardEntry {
  userId: string;
  name: string;
  profilePicture: string | null;
  xp: number;
  level: number;
  rank: number;
  isCurrentUser: boolean;
}

async function fetchGlobalRanking(): Promise<GlobalLeaderboardEntry[]> {
  const response = await api.get<ApiResponseType<GlobalLeaderboardEntry[]>>(
    "/user/global-ranking",
  );
  return unwrapApiResponse(response.data);
}

export function useGlobalRanking() {
  return useQuery({
    queryKey: [`${environment.queryVersion}-global-ranking`],
    queryFn: fetchGlobalRanking,
    staleTime: 1000 * 60, // 1 minute
  });
}
