import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";

export function usePing() {
  return useQuery({
    queryKey: ["ping"],
    queryFn: async () => {
      const result = await api.get<{ success: boolean }>("/ping");
      return result.data.success ?? false;
    },
    staleTime: 1000 * 10, // 10 seconds - health check should be fresh
    refetchInterval: 60 * 1000,
    retry: false,
    refetchOnWindowFocus: false,
  });
}
