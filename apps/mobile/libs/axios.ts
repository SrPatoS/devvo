import { environment } from "@/environment/environment";
import { ApiErrorResponse } from "@/types/api-response.type";
import axios from "axios";
import * as SecureStore from "expo-secure-store";

const api = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("token");
    config.headers.set("x-api-key", environment.apiKey);
    if (token && config.headers) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error: ApiErrorResponse) => {
    console.log("Server error:", {
      message: error.response?.data,
    });
    return Promise.reject(error);
  },
);

export default api;
