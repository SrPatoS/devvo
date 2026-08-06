import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { Analytics } from "@/libs/analytics";
import {
  ApiErrorResponse,
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";
import * as SecureStore from "expo-secure-store";

type DeviceInfo = {
  model: string | null;
  os: string | null;
  osVersion: string | null;
};

interface SignupCredentials {
  email: string;
  password: string;
  name: string;
  device?: DeviceInfo;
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

      const { token, refreshToken } = unwrapApiResponse(response.data);

      if (token && refreshToken) {
        await SecureStore.setItemAsync("token", token);
        await SecureStore.setItemAsync("refreshToken", refreshToken);
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      }

      return response.data;
    },
    onSuccess: () => {
      Analytics.logEvent("sign_up", { method: "email" });
    },
  });
}
