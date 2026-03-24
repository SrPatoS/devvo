import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";

export const useSendResetCode = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      const { data } = await api.post("/password-reset/code", { email });
      return data;
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; code: string; newPassword: string }) => {
      const { data } = await api.post("/password-reset/reset", payload);
      return data;
    },
  });
};
