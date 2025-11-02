import { useEffect } from "react";

import { useRouter } from "expo-router";

import { useSession } from "@/hooks/use-session";

export default function Index() {
  const router = useRouter();

  const { isAuthenticated, loading } = useSession();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/main/dashboard");
    }
  }, [isAuthenticated, loading]);

  if (loading) return null;

  useEffect(() => {
    router.replace("/welcome");
  }, [router]);

  return null;
}
