import type { AxiosError } from "axios";

export type ApiResponseType<T = unknown> = {
  success: boolean;
  message?: string;
  data?: T;
  meta?: {
    timestamp?: string;
    [key: string]: unknown;
  };
  errors?: {
    field: string;
    message: string;
  }[];
};

export type ApiErrorResponse = AxiosError<ApiResponseType<never>>;

export function unwrapApiResponse<T>(response: ApiResponseType<T>): T {
  if (!response.success) {
    throw new Error(response.message || "A API retornou uma resposta inválida.");
  }

  if (response.data === undefined) {
    throw new Error(response.message || "A API não retornou os dados esperados.");
  }

  return response.data;
}
