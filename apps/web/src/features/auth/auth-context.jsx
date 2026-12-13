import { createContext, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import api from "../../lib/api-client";
import { authStorage } from "../../lib/auth-storage";

const AuthContext = createContext(null);

async function getSession() {
  const { data } = await api.get("/auth/session");
  return data.data ?? data;
}

async function login(credentials) {
  const { data } = await api.post("/auth/login", {
    ...credentials,
    device: { model: "Web", os: navigator.platform, osVersion: navigator.userAgent },
  });
  authStorage.save(data.data);
  return data.data;
}

async function loginWithGoogle(credentials) {
  const { data } = await api.post("/auth/google-auth", {
    ...credentials,
    device: { model: "Web", os: navigator.platform, osVersion: navigator.userAgent },
  });
  authStorage.save(data.data);
  return data.data;
}

async function register(input) {
  await api.post("/user", {
    ...input,
    device: { model: "Web", os: navigator.platform, osVersion: navigator.userAgent },
  });
  return login({ email: input.email, password: input.password });
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const session = useQuery({
    queryKey: ["auth", "session"],
    queryFn: getSession,
    enabled: Boolean(authStorage.getAccessToken()),
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["auth"] }),
  });

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["auth"] }),
  });

  const googleLoginMutation = useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["auth"] }),
  });

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(authStorage.getAccessToken()) && session.isSuccess,
      isLoading: session.isLoading || loginMutation.isPending || registerMutation.isPending || googleLoginMutation.isPending,
      login: loginMutation.mutateAsync,
      register: registerMutation.mutateAsync,
      loginWithGoogle: googleLoginMutation.mutateAsync,
      logout: () => {
        authStorage.clear();
        queryClient.clear();
      },
    }),
    [googleLoginMutation.isPending, googleLoginMutation.mutateAsync, loginMutation.isPending, loginMutation.mutateAsync, queryClient, registerMutation.isPending, registerMutation.mutateAsync, session.isLoading, session.isSuccess],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
