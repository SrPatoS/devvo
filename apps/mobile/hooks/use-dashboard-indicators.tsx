import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

export type TodayCompletedPractices = {
  current: number;
  max: number;
};

export type DashboardIndicators = {
  adherence: number;
  averageStars: number;
  todayCompletedPractices: TodayCompletedPractices;
};

export function useDashboardIndicators() {
  return useQuery({
    staleTime: 1000 * 60 * 5,
    queryKey: ["dashboard-indicators"],
    queryFn: async (): Promise<DashboardIndicators> => {
      const response = await api.get<ApiResponseType<DashboardIndicators>>(
        `/practice-result/indicators`,
      );
      console.log(response.data);
      return response.data.data!;
    },
  });
}
