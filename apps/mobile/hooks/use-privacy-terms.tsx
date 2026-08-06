import api from "@/libs/axios";
import { useQuery } from "@tanstack/react-query";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface PrivacyTerms {
  version: string;
  content: string;
  effectiveDate: string;
}

async function fetchPrivacyTerms(): Promise<PrivacyTerms> {
  const response = await api.get<ApiResponseType<PrivacyTerms>>(
    "/privacy-terms",
  );
  return unwrapApiResponse(response.data);
}

export function usePrivacyTerms() {
  return useQuery({
    queryKey: ["privacy-terms"],
    queryFn: fetchPrivacyTerms,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
