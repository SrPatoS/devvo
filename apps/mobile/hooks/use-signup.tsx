import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse, ApiResponseType } from "@/types/api-response.type";
import * as SecureStore from "expo-secure-store";

interface SignupCredentials {
  email: string;
  password: string;
  name: string;
  difficultyLevel: string;
  interestedLanguages: string[];
}

export function useSignup() {
  return useMutation<
    ApiResponseType<{ token: string; refreshToken: string }>,
    ApiErrorResponse,
    SignupCredentials
  >({
    mutationFn: async (credentials: SignupCredentials) => {
      const response = await api.post<
        ApiResponseType<{ token: string; refreshToken: string }>
      >("/user", credentials);

      const { token, refreshToken } = response.data.data;

      if (token && refreshToken) {
        await SecureStore.setItemAsync("token", token);
        await SecureStore.setItemAsync("refreshToken", refreshToken);
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      }

      return response.data;
    },
  });
}
