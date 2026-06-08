'use client';

import React from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { useServiceHealth } from '@/hooks/useServiceHealth';
import { MetricCard } from '@/components/ui/MetricCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ServiceHealthPanel } from '@/components/panels/ServiceHealthPanel';
import { ActiveSessionsPanel } from '@/components/panels/ActiveSessionsPanel';
import { ErrorRatePanel } from '@/components/panels/ErrorRatePanel';
import { TokenVelocityChart } from '@/components/charts/TokenVelocityChart';
import { SessionActivityChart } from '@/components/charts/SessionActivityChart';
import { formatNumber, getErrorRateColorClass } from '@/lib/utils';

function AetherLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-8 w-8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 3L35 12V28L20 37L5 28V12L20 3Z"
        stroke="#6366f1"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M20 3L20 37M5 12L35 28M35 12L5 28"
        stroke="#818cf8"
        strokeWidth="0.8"
        strokeOpacity="0.5"
      />
      <circle cx="20" cy="20" r="4" fill="#6366f1" />
      <circle cx="20" cy="3" r="2" fill="#818cf8" />
      <circle cx="35" cy="12" r="2" fill="#818cf8" />
      <circle cx="35" cy="28" r="2" fill="#818cf8" />
      <circle cx="20" cy="37" r="2" fill="#818cf8" />
      <circle cx="5" cy="28" r="2" fill="#818cf8" />
      <circle cx="5" cy="12" r="2" fill="#818cf8" />
    </svg>
  );
}

function RefreshIcon({ spinning }: { spinning: boolean }) {
  return (
    <svg
      className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  );
}

function SessionsIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function TokensIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}

export default function DashboardPage(): React.ReactElement {
  const { data, loading, error, refresh } = useMetrics();
  const { services } = useServiceHealth();

  const [isManualRefreshing, setIsManualRefreshing] = React.useState(false);

  function handleRefresh() {
    setIsManualRefreshing(true);
    refresh();
    setTimeout(() => setIsManualRefreshing(false), 600);
  }

  const totalSessions = data?.metrics.length ?? 0;
  const totalTokens = data?.metrics.reduce((sum, m) => sum + m.total_tokens, 0) ?? 0;
  const errorRate = data?.error_rate ?? 0;
  const errorColorClass = getErrorRateColorClass(errorRate);

  const lastUpdated = data?.last_updated
    ? new Date(data.last_updated).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
    : null;

  if (loading && !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#0a0a0f]">
        <AetherLogo />
        <LoadingSpinner label="Initializing Aether Ops Control Center..." size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-[#0a0a0f]/90 backdrop-blur-md">
        <div className="mx-auto max-w-screen-2xl px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AetherLogo />
              <div>
                <h1 className="text-sm font-bold tracking-wide text-slate-100">
                  Aether Ops Control Center
                </h1>
                <p className="text-xs text-slate-500">
                  Distributed Agent Orchestration Mesh
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {lastUpdated && (
                <span className="hidden text-xs text-slate-500 sm:block">
                  Last updated{' '}
                  <span className="font-mono text-slate-400">{lastUpdated}</span>
                </span>
              )}
              <button
                onClick={handleRefresh}
                disabled={isManualRefreshing}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100 disabled:opacity-50"
              >
                <RefreshIcon spinning={isManualRefreshing} />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="border-b border-red-500/20 bg-red-500/10 px-6 py-3">
          <div className="mx-auto max-w-screen-2xl flex items-center gap-2">
            <ErrorIcon />
            <p className="text-xs text-red-400">
              <span className="font-semibold">Data fetch error:</span> {error} — displaying last known data.
            </p>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="mx-auto max-w-screen-2xl space-y-6 px-6 py-6">
        {/* Row 1: Summary metric cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            title="Active Sessions"
            value={totalSessions}
            subtitle="Unique source apps reporting"
            trend="neutral"
            colorClass="text-sky-400"
            icon={<SessionsIcon />}
          />
          <MetricCard
            title="Total Tokens Processed"
            value={formatNumber(totalTokens)}
            subtitle="Cumulative across all apps"
            trend={totalTokens > 0 ? 'up' : 'neutral'}
            colorClass="text-violet-400"
            icon={<TokensIcon />}
          />
          <MetricCard
            title="Current Error Rate"
            value={`${errorRate.toFixed(2)}%`}
            subtitle={
              errorRate < 1
                ? 'Within nominal range'
                : errorRate < 5
                ? 'Elevated — monitor closely'
                : 'Critical — immediate attention required'
            }
            trend={errorRate < 1 ? 'down' : 'up'}
            colorClass={errorColorClass}
            icon={<ErrorIcon />}
          />
        </div>

        {/* Row 2: Service Health (full width) */}
        <ServiceHealthPanel services={services} />

        {/* Row 3: Token Velocity Chart (60%) + Error Rate Panel (40%) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <TokenVelocityChart velocity={data?.velocity ?? null} />
          </div>
          <div className="lg:col-span-2">
            <ErrorRatePanel
              errorRate={errorRate}
              velocity={
                data?.velocity ?? {
                  window_minutes: 5,
                  total_tokens: 0,
                  tokens_per_minute: 0,
                  frames_per_minute: 0,
                }
              }
            />
          </div>
        </div>

        {/* Row 4: Session Activity Chart (50%) + Active Sessions Panel (50%) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SessionActivityChart metrics={data?.metrics ?? []} />
          <ActiveSessionsPanel metrics={data?.metrics ?? []} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 px-6 py-4">
        <div className="mx-auto max-w-screen-2xl flex items-center justify-between">
          <p className="text-xs text-slate-600">
            Project Aether &mdash; Internal Ops Control Center
          </p>
          <p className="text-xs text-slate-600">
            Auto-refresh: services every 15s &bull; metrics every 10s
          </p>
        </div>
      </footer>
    </div>
  );
}
