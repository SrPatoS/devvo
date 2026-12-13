export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  meta?: {
    timestamp: string;
  };
  message?: string;
  errors?: { field: string; message: string }[];
};
