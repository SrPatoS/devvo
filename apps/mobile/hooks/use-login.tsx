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

type LoginCredentials =
  | {
      email: string;
      password: string;
      device?: DeviceInfo;
    }
  | {
      token: string;
      device?: DeviceInfo;
    };

type LoginResponse = {
  token: string;
  refreshToken: string;
  needsOnboarding?: boolean;
};

export enum UserAuthOption {
  DEFAULT = "default",
  GOOGLE = "google",
}
export function useLogin(authOption: UserAuthOption = UserAuthOption.DEFAULT) {
  return useMutation<LoginResponse, ApiErrorResponse, LoginCredentials>({
    mutationFn: async (credentials: LoginCredentials) => {
      const endpoint =
        authOption === UserAuthOption.GOOGLE
          ? "/auth/google-auth"
          : "/auth/login";
      const response = await api.post<ApiResponseType<LoginResponse>>(
        endpoint,
        credentials,
      );
      const data = unwrapApiResponse(response.data);

      await SecureStore.setItemAsync("token", data.token);
      await SecureStore.setItemAsync("refreshToken", data.refreshToken);

      return data;
    },
    onSuccess: (_, variables) => {
      Analytics.logEvent("login", { 
        method: "email" in variables ? "email" : "google" 
      });
    },
  });
}
