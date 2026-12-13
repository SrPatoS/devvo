import { useSession } from "./use-session";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { setAccessToken } from "@/libs/axios";

export function useAuth() {
  const session = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();

  const signOut = async () => {
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("refreshToken");
    setAccessToken(null);
    queryClient.clear();
    router.replace("/auth/login");
  };

  return {
    ...session,
    signOut,
  };
}
