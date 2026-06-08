'use client';

import { useState, useEffect, useCallback } from 'react';
import { fetchDashboardData } from '@/lib/api';
import type { DashboardData } from '@/lib/types';
import { useAutoRefresh } from './useAutoRefresh';

interface MetricsState {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useMetrics(): MetricsState {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { tick, forceRefresh } = useAutoRefresh(10000);

  const load = useCallback(async () => {
    try {
      setError(null);
      const result = await fetchDashboardData();
      setData(result);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setError(null);
        const result = await fetchDashboardData();
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
          setLoading(false);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { data, loading, error, refresh: forceRefresh };
}
