import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse, ApiResponseType } from "@/types/api-response.type";

interface OnboardingPreferences {
  difficultyLevel: string;
  interestedLanguages: string[];
}

export function useUpdateOnboardingPreferences() {
  return useMutation<
    ApiResponseType<null>,
    ApiErrorResponse,
    OnboardingPreferences
  >({
    mutationFn: async (preferences: OnboardingPreferences) => {
      const response = await api.patch<ApiResponseType<null>>(
        "/user/onboarding-preferences",
        preferences
      );
      return response.data;
    },
  });
}
