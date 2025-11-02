import { useEffect } from "react";

import { useRouter } from "expo-router";

import { useSession } from "@/hooks/use-session";

export default function Index() {
  const router = useRouter();

  const { isAuthenticated, loading } = useSession();

  useEffect(() => {
    if (loading) return;

    if (isAuthenticated) {
      router.replace("/main/dashboard");
    } else {
      router.replace("/welcome");
    }
  }, [isAuthenticated, loading, router]);

  return null;
}
