import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";

async function requestAccountDeletion() {
  const response = await api.delete("/user/account");
  return response.data;
}

export function useRequestAccountDeletion() {
  return useMutation({
    mutationFn: requestAccountDeletion,
  });
}
