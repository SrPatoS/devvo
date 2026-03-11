import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/libs/axios";
import { ApiErrorResponse } from "@/types/api-response.type";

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

export function useStore() {
  const queryClient = useQueryClient();

  // Fetch all available items
  const itemsQuery = useQuery({
    queryKey: ["store-items"],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: StoreItem[] }>("/store/items");
      return data.data;
    },
  });

  // Fetch user inventory
  const inventoryQuery = useQuery({
    queryKey: ["user-inventory"],
    queryFn: async () => {
      const { data } = await api.get<{ success: boolean; data: InventoryItem[] }>("/store/inventory");
      return data.data;
    },
  });

  // Purchase item mutation
  const purchaseMutation = useMutation<any, ApiErrorResponse, string>({
    mutationFn: async (itemId: string) => {
      const { data } = await api.post("/store/purchase", { itemId });
      return data;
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
      const { data } = await api.post("/store/set-theme", { themeId });
      return data;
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
