import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface WeeklyActivity {
  day: string;
  xp: number;
}

export interface ActivityStats {
  dailyXp: number;
  dailyGoal: number;
  dailyChallenge: {
    completed: number;
    goal: number;
  };
  weeklyActivity: WeeklyActivity[];
}

async function fetchActivityStats(): Promise<ActivityStats> {
  const response = await api.get<ApiResponseType<ActivityStats>>(
    "/user/activity-stats",
  );
  return unwrapApiResponse(response.data);
}

export function useActivityStats() {
  return useQuery({
    queryKey: ["user-activity-stats"],
    queryFn: fetchActivityStats,
    staleTime: 1000 * 30, // 30 seconds - activity changes throughout the day
  });
}
