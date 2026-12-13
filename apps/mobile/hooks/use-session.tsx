import { useEffect, useState } from "react";

import * as SecureStore from "expo-secure-store";

export function useSession() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync("token");
      setIsAuthenticated(!!token);
      setLoading(false);
    })();
  }, []);

  return { isAuthenticated, loading };
}
