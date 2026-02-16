import { useState, useEffect, useCallback } from "react";
import { apiKeyApi } from "@/lib/api";

export interface ApiKey {
  id: string;
  key: string;
  name: string;
  createdAt: string;
}

export function useApiKeys() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);

  const loadKeys = useCallback(async () => {
    try {
      const res = await apiKeyApi.list();
      setKeys(res.data);
    } catch {
      // not authenticated or error — keep empty
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKeys();
  }, [loadKeys]);

  const generateKey = useCallback(async (name: string) => {
    const res = await apiKeyApi.create(name.trim());
    const newKey = res.data;
    setKeys((prev) => [newKey, ...prev]);
    return newKey;
  }, []);

  const revokeKey = useCallback(async (id: string) => {
    await apiKeyApi.revoke(id);
    setKeys((prev) => prev.filter((k) => k.id !== id));
  }, []);

  return { keys, loading, generateKey, revokeKey };
}
