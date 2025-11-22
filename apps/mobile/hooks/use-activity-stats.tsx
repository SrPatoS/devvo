import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";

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
  const response = await api.get("/user/activity-stats");
  return response.data.data;
}

export function useActivityStats() {
  return useQuery({
    queryKey: ["user-activity-stats"],
    queryFn: fetchActivityStats,
    staleTime: 1000 * 30, // 30 seconds - activity changes throughout the day
  });
}
