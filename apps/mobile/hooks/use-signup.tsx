import { useMutation } from "@tanstack/react-query";
import { Alert } from "react-native";

import api from "@/libs/axios";
import { ApiErrorResponse, ApiResponseType } from "@/types/api-response.type";
import { AxiosError } from "axios";

interface SignupCredentials {
  email: string;
  password: string;
  name: string;
}

export function useSignup() {
  return useMutation<
    ApiResponseType<null>,
    ApiErrorResponse,
    SignupCredentials
  >({
    mutationFn: async (credentials: SignupCredentials) => {
      const response = await api.post<ApiResponseType<null>>(
        "/user",
        credentials,
      );
      return response.data;
    },
  });
}
