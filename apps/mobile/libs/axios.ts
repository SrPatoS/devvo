import { environment } from "@/environment/environment";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

const api = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

// axios SEM interceptors pra refresh (evita loop)
const authApi = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

let accessToken: string | null = null;
let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];
let refreshFailQueue: Array<(err: any) => void> = [];

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

function onRefreshed(token: string) {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue = [];
}

function onRefreshFailed(err: any) {
  refreshFailQueue.forEach((cb) => cb(err));
  refreshFailQueue = [];
}

api.interceptors.request.use(async (config) => {
  config.headers.set("x-api-key", environment.apiKey);

  if (!accessToken) {
    accessToken = await SecureStore.getItemAsync("token");
  }

  if (accessToken) config.headers.set("Authorization", `Bearer ${accessToken}`);

  if (environment.enabledApiLogs) {
    console.log(
      `[REQUEST] ${config.method?.toUpperCase()} ${config.url}`,
      config.data || config.params || "",
    );
  }

  return config;
});

api.interceptors.response.use(
  (r) => r,
  async (error: AxiosError) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    if (
      !originalRequest ||
      error.response?.status !== 401 ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const refreshToken = await SecureStore.getItemAsync("refreshToken");
    const expiredAccessToken = await SecureStore.getItemAsync("token");

    if (!refreshToken || !expiredAccessToken) {
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("refreshToken");
      setAccessToken(null);
      router.replace("/welcome");
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push((newToken) => {
          originalRequest.headers.set("Authorization", `Bearer ${newToken}`);
          resolve(api(originalRequest));
        });
        refreshFailQueue.push(reject);
      });
    }

    isRefreshing = true;

    try {
      const resp = await authApi.post<
        ApiResponseType<{ accessToken: string; refreshToken: string }>
      >(
        "/auth/refresh-token",
        { refreshToken, expiredAccessToken },
        { headers: { "x-api-key": environment.apiKey } }, // sem Authorization
      );

      const { accessToken, refreshToken: newRefresh } = unwrapApiResponse(
        resp.data,
      );

      await SecureStore.setItemAsync("token", accessToken);
      await SecureStore.setItemAsync("refreshToken", newRefresh);
      setAccessToken(accessToken);

      api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
      onRefreshed(accessToken);

      originalRequest.headers.set("Authorization", `Bearer ${accessToken}`);
      return api(originalRequest);
    } catch (err) {
      onRefreshFailed(err);
      await SecureStore.deleteItemAsync("token");
      await SecureStore.deleteItemAsync("refreshToken");
      setAccessToken(null);
      router.replace("/welcome");
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
