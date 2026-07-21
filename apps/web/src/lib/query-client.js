import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (attempt, error) => error?.response?.status !== 401 && attempt < 2,
      refetchOnWindowFocus: false,
    },
  },
});
