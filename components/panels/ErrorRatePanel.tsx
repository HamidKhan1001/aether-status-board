import React from 'react';
import type { TokenVelocity } from '@/lib/types';
import { formatNumber, getErrorRateColorClass } from '@/lib/utils';

interface ErrorRatePanelProps {
  errorRate: number;
  velocity: TokenVelocity;
}

function GaugeArc({ percentage }: { percentage: number }) {
  const radius = 40;
  const circumference = Math.PI * radius;
  const filled = Math.min(percentage / 100, 1) * circumference;
  const gap = circumference - filled;

  return (
    <svg viewBox="0 0 100 60" className="w-32">
      <path
        d="M 10 55 A 40 40 0 0 1 90 55"
        fill="none"
        stroke="#1e293b"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M 10 55 A 40 40 0 0 1 90 55"
        fill="none"
        stroke={
          percentage < 1
            ? '#10b981'
            : percentage < 5
            ? '#f59e0b'
            : '#ef4444'
        }
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${filled} ${gap}`}
        style={{ transition: 'stroke-dasharray 0.5s ease' }}
      />
    </svg>
  );
}

export function ErrorRatePanel({
  errorRate,
  velocity,
}: ErrorRatePanelProps): React.ReactElement {
  const errorColorClass = getErrorRateColorClass(errorRate);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-100">
          Error Rate &amp; Velocity
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Current window metrics
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Error Rate */}
        <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            Error Rate
          </p>
          <GaugeArc percentage={errorRate} />
          <p className={`-mt-1 text-3xl font-bold ${errorColorClass}`}>
            {errorRate.toFixed(2)}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {errorRate < 1
              ? 'Nominal'
              : errorRate < 5
              ? 'Elevated'
              : 'Critical'}
          </p>
        </div>

        {/* Token Velocity */}
        <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            Throughput
          </p>
          <div className="mt-2 flex flex-col items-center">
            <p className="text-3xl font-bold text-violet-400">
              {formatNumber(velocity.tokens_per_minute)}
            </p>
            <p className="mt-1 text-xs text-slate-400">tokens / min</p>
          </div>
          <div className="mt-4 w-full space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Frames/min</span>
              <span className="font-mono text-slate-300">
                {formatNumber(velocity.frames_per_minute)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Window</span>
              <span className="font-mono text-slate-300">
                {velocity.window_minutes}m
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Total tokens</span>
              <span className="font-mono text-slate-300">
                {formatNumber(velocity.total_tokens)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
