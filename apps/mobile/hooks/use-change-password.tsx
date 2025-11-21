import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";

async function changePassword(data: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ success: boolean; message: string }> {
  const response = await api.post("/user/change-password", data);
  return response.data;
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
  });
}
