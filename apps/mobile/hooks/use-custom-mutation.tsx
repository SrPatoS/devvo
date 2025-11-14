import { useMutation, useQueryClient } from "@tanstack/react-query";

type MutationFn<TData, TVariables> = (
  variables: TVariables,
) => Promise<TData>;

interface UseCustomMutationOptions<TData, TVariables> {
  mutationFn: MutationFn<TData, TVariables>;
  queryKeysToInvalidate?: string[];
}

export function useCustomMutation<
  TData = unknown,
  TError = unknown,
  TVariables = void,
>({
  mutationFn,
  queryKeysToInvalidate = [],
}: UseCustomMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient();

  return useMutation<TData, TError, TVariables>({
    mutationFn,
    onSuccess: async () => {
      for (const key of queryKeysToInvalidate) {
        await queryClient.invalidateQueries({ queryKey: [key] });
      }
    },
  });
}
