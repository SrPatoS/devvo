import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";

export interface PrivacyTerms {
  version: string;
  content: string;
  effectiveDate: string;
}

async function fetchPrivacyTerms(): Promise<PrivacyTerms> {
  const response = await api.get("/privacy-terms");
  return response.data.data;
}

export function usePrivacyTerms() {
  return useQuery({
    queryKey: ["privacy-terms"],
    queryFn: fetchPrivacyTerms,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
