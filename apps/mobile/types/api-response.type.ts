import { AxiosError } from "axios";

export type ApiResponseType<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type ApiErrorResponse = AxiosError<
  ApiResponseType<{
    errors: {
      field: string;
      message: string;
    }[];
  }>
>;
