import { useQuery } from "@tanstack/react-query";
import api from "@/libs/axios";

export interface SandboxChallenge {
  _id: string;
  title: string;
  description: string;
  language: string;
  difficultyId: string;
  points: number;
  initialCode?: string;
  difficulty?: { title: string };
  isCompleted?: boolean;
}

export function useSandboxChallenges(language?: string) {
  return useQuery({
    queryKey: ["sandbox-challenges", language],
    queryFn: async () => {
      const params = language ? { language } : {};
      const response = await api.get<SandboxChallenge[]>("/sandbox/challenges", { params });
      return response.data;
    },
    enabled: !!language,
  });
}
