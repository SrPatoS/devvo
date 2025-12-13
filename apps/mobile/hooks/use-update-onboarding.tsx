import { queryClient } from "@/libs/react-query";
import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse, ApiResponseType } from "@/types/api-response.type";

interface OnboardingPreferencesData {
  difficultyLevel: string;
  interestedLanguages: string[];
}

export function useUpdateOnboarding() {
  return useMutation<
    ApiResponseType<any>,
    ApiErrorResponse,
    OnboardingPreferencesData
  >({
    mutationFn: async (data: OnboardingPreferencesData) => {
      const response = await api.patch<ApiResponseType<any>>(
        "/user/onboarding-preferences",
        data,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });
}
