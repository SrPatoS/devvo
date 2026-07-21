import axios from "axios";

import { authStorage } from "./auth-storage";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 12_000,
  headers: { "Content-Type": "application/json" },
});

const refreshClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 12_000,
  headers: { "Content-Type": "application/json" },
});

const withApiKey = (config) => {
  if (import.meta.env.VITE_API_KEY) {
    config.headers["x-api-key"] = import.meta.env.VITE_API_KEY;
  }
  return config;
};

api.interceptors.request.use((config) => {
  withApiKey(config);
  const token = authStorage.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

refreshClient.interceptors.request.use(withApiKey);

let refreshPromise = null;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    const isUnauthorized = error.response?.status === 401;
    const isRefreshRequest = request?.url?.includes("/auth/refresh-token");

    if (!request || !isUnauthorized || request._retry || isRefreshRequest) {
      return Promise.reject(error);
    }

    const refreshToken = authStorage.getRefreshToken();
    const expiredAccessToken = authStorage.getAccessToken();
    if (!refreshToken || !expiredAccessToken) {
      authStorage.clear();
      return Promise.reject(error);
    }

    request._retry = true;
    refreshPromise ??= refreshClient
      .post("/auth/refresh-token", { refreshToken, expiredAccessToken })
      .then(({ data }) => {
        const tokens = data.data;
        authStorage.save(tokens);
        return tokens.token;
      })
      .catch((refreshError) => {
        authStorage.clear();
        throw refreshError;
      })
      .finally(() => {
        refreshPromise = null;
      });

    const token = await refreshPromise;
    request.headers.Authorization = `Bearer ${token}`;
    return api(request);
  },
);

export function getApiErrorMessage(error, fallback = "Algo não saiu como esperado.") {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error?.message ||
    error?.message ||
    fallback
  );
}

export default api;
