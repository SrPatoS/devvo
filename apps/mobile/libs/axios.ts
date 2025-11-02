import { environment } from "@/environment/environment";
import { ApiResponseType } from "@/types/api-response.type";
import axios from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

const api = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync("token");
  config.headers.set("x-api-key", environment.apiKey);
  if (token && config.headers) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

api.interceptors.request.use((request) => {
  if (environment.enabledApiLogs) {
    console.log(
      `[REQUEST] ${request.method?.toUpperCase()} ${request.url}`,
      request.data || request.params || "",
    );
  }
  return request;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      originalRequest &&
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      const refreshToken = await SecureStore.getItemAsync("refreshToken");
      const expiredAccessToken = await SecureStore.getItemAsync("token");

      if (refreshToken && expiredAccessToken) {
        try {
          const { data } = (
            await axios.post<
              ApiResponseType<{ accessToken: string; refreshToken: string }>
            >(
              `${environment.apiBaseUrl}/auth/refresh`,
              { refreshToken, expiredAccessToken },
              { headers: { "x-api-key": environment.apiKey } },
            )
          ).data;

          await SecureStore.setItemAsync("token", data.accessToken);
          await SecureStore.setItemAsync("refreshToken", data.refreshToken);
          api.defaults.headers.common["Authorization"] =
            `Bearer ${data.accessToken}`;
          if (originalRequest.headers)
            originalRequest.headers["Authorization"] =
              `Bearer ${data.accessToken}`;
          return api(originalRequest);
        } catch {
          await SecureStore.deleteItemAsync("token");
          await SecureStore.deleteItemAsync("refreshToken");
          router.replace("/auth/login");
        }
      } else {
        await SecureStore.deleteItemAsync("token");
        await SecureStore.deleteItemAsync("refreshToken");
        router.replace("/auth/login");
      }
    }

    return Promise.reject(error);
  },
);

export default api;
