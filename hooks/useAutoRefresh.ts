'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface AutoRefreshState {
  tick: number;
  isRefreshing: boolean;
  lastRefreshed: Date | null;
  forceRefresh: () => void;
}

export function useAutoRefresh(intervalMs: number = 10000): AutoRefreshState {
  const [tick, setTick] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);
  const refreshingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerRefresh = useCallback(() => {
    setIsRefreshing(true);
    setLastRefreshed(new Date());
    setTick((t) => t + 1);

    if (refreshingTimerRef.current) {
      clearTimeout(refreshingTimerRef.current);
    }
    refreshingTimerRef.current = setTimeout(() => {
      setIsRefreshing(false);
    }, 500);
  }, []);

  useEffect(() => {
    const interval = setInterval(triggerRefresh, intervalMs);
    return () => {
      clearInterval(interval);
      if (refreshingTimerRef.current) {
        clearTimeout(refreshingTimerRef.current);
      }
    };
  }, [intervalMs, triggerRefresh]);

  return {
    tick,
    isRefreshing,
    lastRefreshed,
    forceRefresh: triggerRefresh,
  };
}
