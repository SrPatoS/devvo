import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

export type UserLevel = {
  xp: number;
  stars: number;
  level: number;
  levelTitle: string;
};

export function useUserLevel() {
  return useQuery({
    queryKey: ["user-level"],
    queryFn: async (): Promise<UserLevel> => {
      const response =
        await api.get<ApiResponseType<UserLevel>>("/user-level/level");
      return response.data.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - level thresholds are static
  });
}
