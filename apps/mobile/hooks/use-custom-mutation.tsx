import { useMutation, useQueryClient } from "@tanstack/react-query";

type MutationFn<TData, TVariables> = (
  variables: TVariables,
) => Promise<TData>;

interface UseCustomMutationOptions<TData, TVariables> {
  mutationFn: MutationFn<TData, TVariables>;
  queryKeysToInvalidate?: string[];
  onSuccess?: (data: TData, variables: TVariables) => void | Promise<void>;
}

export function useCustomMutation<
  TData = unknown,
  TError = unknown,
  TVariables = void,
>({
  mutationFn,
  queryKeysToInvalidate = [],
  onSuccess,
}: UseCustomMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, TVariables>({
    mutationFn,
    onSuccess: async (data, variables) => {
      for (const key of queryKeysToInvalidate) {
        await queryClient.invalidateQueries({ queryKey: [key] });
      }
      if (onSuccess) {
        await onSuccess(data, variables);
      }
    },
  });
}
