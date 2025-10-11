import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";
import { ApiErrorResponse, ApiResponseType } from "@/types/api-response.type";

type Session = { success: boolean };

export function useSession() {
  return useQuery<ApiResponseType<Session>, ApiErrorResponse>({
    queryKey: ["session"],
    queryFn: async () => {
      const { data } = await api.get<ApiResponseType<Session>>("/auth/session");
      return data;
    },
    retry: false,
    refetchOnWindowFocus: false,
  });
}
