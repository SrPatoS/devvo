import { useQuery } from "@tanstack/react-query";
import api from "@/libs/axios";

export interface WeeklyActivity {
  day: string;
  xp: number;
}

export interface ActivityStats {
  dailyXp: number;
  dailyGoal: number;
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
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}
