import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface AppBanner {
  id: string;
  title: string;
  description: string;
  icon: string;
  ctaLabel: string;
  actionUrl: string;
  placement: "HOME_TOP";
  rewardXp: number;
  rewardLabel: string | null;
  backgroundColor: string | null;
  accentColor: string | null;
  isCompleted: boolean;
}

async function fetchBanners(): Promise<AppBanner[]> {
  const response = await api.get<ApiResponseType<AppBanner[]>>("/banner");
  return unwrapApiResponse(response.data);
}

export function useBanners() {
  return useQuery({
    queryKey: ["banners"],
    queryFn: fetchBanners,
    staleTime: 1000 * 60,
  });
}

export function useCompleteBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bannerId: string) => {
      const response = await api.post<
        ApiResponseType<{ xpReward: number; achievementId: string | null }>
      >("/banner/complete", { bannerId });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      queryClient.invalidateQueries({ queryKey: ["user-level"] });
      queryClient.invalidateQueries({ queryKey: ["user-achievements"] });
    },
  });
}
