import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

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
    queryKey: ["dashboard-indicators"],
    queryFn: async (): Promise<DashboardIndicators> => {
      const response = await api.get<ApiResponseType<DashboardIndicators>>(
        `/practice-result/indicators`,
      );
      return unwrapApiResponse(response.data);
    },
    staleTime: 1000 * 60, // 1 minute - indicators updated frequently
  });
}
