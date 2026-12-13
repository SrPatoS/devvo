import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

export const useSendResetCode = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      const response = await api.post<ApiResponseType<Record<string, never>>>(
        "/password-reset/code",
        { email },
      );
      return response.data;
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; code: string; newPassword: string }) => {
      const response = await api.post<ApiResponseType<Record<string, never>>>(
        "/password-reset/reset",
        payload,
      );
      return response.data;
    },
  });
};
