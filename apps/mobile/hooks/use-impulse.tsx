import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface ImpulseStats {
  currentStreak: number;
  isStreakActiveToday: boolean;
  lastConcludedAt: string | null;
  streakHistory: boolean[];
}

async function fetchImpulseStats(): Promise<ImpulseStats> {
  const response = await api.get<ApiResponseType<ImpulseStats>>(
    "/user/impulse",
  );
  return unwrapApiResponse(response.data);
}

export function useImpulse() {
  return useQuery({
    queryKey: ["user-impulse"],
    queryFn: fetchImpulseStats,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
