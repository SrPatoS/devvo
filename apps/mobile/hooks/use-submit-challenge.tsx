import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/libs/axios";

export interface SubmitChallengeInput {
  challengeId: string;
  code: string;
  language: string;
}

export interface SubmitChallengeOutput {
  success: boolean;
  pointsAwarded: number;
  message: string;
  output?: string;
}

export function useSubmitChallenge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SubmitChallengeInput) => {
      const response = await api.post<SubmitChallengeOutput>("/sandbox/submit", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sandbox-challenges"] });
      queryClient.invalidateQueries({ queryKey: ["user-profile"] }); // Update points too!
    },
  });
}
