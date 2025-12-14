import { useQuery } from "@tanstack/react-query";
import api from "@/libs/axios";
import { ApiResponseType } from "@/types/api-response.type";

export interface Difficulty {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Language {
  id: string;
  name: string;
  color: string;
  icon: string;
  difficultyLevels: string[];
}

export interface ReferenceData {
  difficulties: Difficulty[];
  languages: Language[];
}

export function useReferences() {
  return useQuery({
    queryKey: ["references"],
    queryFn: async () => {
      const response = await api.get<ReferenceData>("/reference");
      return response.data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
