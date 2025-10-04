export type ApiResponse = {
  success: boolean;
  data?: any;
  meta?: {
    timestamp: string;
  };
  message?: string;
  errors?: { field: string; message: string }[];
};
