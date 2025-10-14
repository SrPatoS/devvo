import { useQuery } from "@tanstack/react-query";

import api from "@/libs/axios";

interface Unit {
  id: string;
  title: string;
  icon: string;
  progress: number;
  stars: number;
  totalStars: number;
  status: "locked" | "available" | "in-progress" | "completed";
  color: [string, string];
}

export function useUnit() {
  return useQuery({
    queryKey: ["unit"],
    queryFn: async () => {
      const response = await api.get<Unit[]>("/unit");
      return response.data;
    },
  });
}
