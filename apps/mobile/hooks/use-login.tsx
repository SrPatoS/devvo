import { useMutation } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse } from "@/types/api-response.type";
import { AxiosError } from "axios";
import * as SecureStore from "expo-secure-store";

type LoginCredentials = {
  email: string;
  password: string;
};

type LoginResponse = {
  token: string;
  refreshToken: string;
};

export function useLogin() {
  return useMutation<LoginResponse, ApiErrorResponse, LoginCredentials>({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await api.post("/auth/login", credentials);
      const { token, refreshToken } = response.data.data;

      await SecureStore.setItemAsync("token", token);
      await SecureStore.setItemAsync("refreshToken", refreshToken);

      return { token, refreshToken };
    },
  });
}
