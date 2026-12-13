import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

interface AccountDeletionResponse {
  message: string;
  deletionScheduledAt: string;
}

async function requestAccountDeletion(): Promise<
  ApiResponseType<AccountDeletionResponse>
> {
  const response = await api.delete<ApiResponseType<AccountDeletionResponse>>(
    "/user/account",
  );
  return response.data;
}

export function useRequestAccountDeletion() {
  return useMutation({
    mutationFn: requestAccountDeletion,
  });
}
