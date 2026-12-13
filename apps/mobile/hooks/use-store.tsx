import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/libs/axios";
import {
  ApiErrorResponse,
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export type StoreItemType = "theme" | "consumable" | "avatar";

export interface StoreItem {
  _id: string;
  title: string;
  description: string;
  price: number;
  type: StoreItemType;
  icon: string;
  metadata?: Record<string, any>;
  isActive: boolean;
}

export interface InventoryItem {
  _id: string;
  userId: string;
  itemId: StoreItem;
  purchasedAt: string;
}

interface LegacySetThemeResponse {
  success: boolean;
  theme?: string;
}

export function useStore() {
  const queryClient = useQueryClient();

  // Fetch all available items
  const itemsQuery = useQuery({
    queryKey: ["store-items"],
    queryFn: async () => {
      const response = await api.get<ApiResponseType<StoreItem[]>>(
        "/store/items",
      );
      return unwrapApiResponse(response.data);
    },
  });

  // Fetch user inventory
  const inventoryQuery = useQuery({
    queryKey: ["user-inventory"],
    queryFn: async () => {
      const response = await api.get<ApiResponseType<InventoryItem[]>>(
        "/store/inventory",
      );
      return unwrapApiResponse(response.data);
    },
  });

  // Purchase item mutation
  const purchaseMutation = useMutation<any, ApiErrorResponse, string>({
    mutationFn: async (itemId: string) => {
      const response = await api.post<ApiResponseType<InventoryItem>>(
        "/store/purchase",
        { itemId },
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate relevant queries to update balance and inventory
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      queryClient.invalidateQueries({ queryKey: ["user-inventory"] });
    },
  });

  // Set theme mutation
  const setThemeMutation = useMutation<any, ApiErrorResponse, string>({
    mutationFn: async (themeId: string) => {
      // This endpoint keeps its legacy response shape for older app versions.
      const response = await api.post<LegacySetThemeResponse>(
        "/store/set-theme",
        { themeId },
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });

  return {
    items: itemsQuery.data ?? [],
    inventory: inventoryQuery.data ?? [],
    isLoadingItems: itemsQuery.isLoading,
    isLoadingInventory: inventoryQuery.isLoading,
    purchase: purchaseMutation.mutateAsync,
    isPurchasing: purchaseMutation.isPending,
    setTheme: setThemeMutation.mutateAsync,
    isSettingTheme: setThemeMutation.isPending,
  };
}
