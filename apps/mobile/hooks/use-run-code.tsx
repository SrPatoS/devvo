import { useMutation } from "@tanstack/react-query";
import api from "@/libs/axios";

interface RunCodePayload {
  language: string;
  code: string;
}

interface RunCodeResponse {
  stdout: string;
  stderr: string;
  code: number;
}

export function useRunCode() {
  return useMutation({
    mutationFn: async (payload: RunCodePayload) => {
      const response = await api.post<RunCodeResponse>("/sandbox/run", payload);
      return response.data;
    },
  });
}
