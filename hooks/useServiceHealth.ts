'use client';

import { useState, useEffect } from 'react';
import { fetchAllServiceHealth } from '@/lib/api';
import type { ServiceHealth } from '@/lib/types';
import { useAutoRefresh } from './useAutoRefresh';

interface ServiceHealthState {
  services: ServiceHealth[];
  loading: boolean;
  error: string | null;
}

export function useServiceHealth(): ServiceHealthState {
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { tick } = useAutoRefresh(15000);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setError(null);
        const data = await fetchAllServiceHealth();
        if (!cancelled) {
          setServices(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch service health');
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { services, loading, error };
}
