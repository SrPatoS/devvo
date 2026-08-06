import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

async function changePassword(data: {
  currentPassword: string;
  newPassword: string;
}): Promise<ApiResponseType<null>> {
  const response = await api.post<ApiResponseType<null>>(
    "/user/change-password",
    data,
  );
  return response.data;
}

export function useChangePassword() {
  return useMutation({
    mutationFn: changePassword,
  });
}
