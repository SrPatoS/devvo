import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  date: string;
  unlocked: boolean;
}

async function fetchUserAchievements(): Promise<Achievement[]> {
  const response = await api.get("/user-achievements");
  return response.data.data;
}

export function useUserAchievements(enabled: boolean = true) {
  return useQuery({
    queryKey: ["user-achievements"],
    queryFn: fetchUserAchievements,
    staleTime: 1000 * 60, // 1 minute - achievements earned periodically
    enabled,
  });
}
