import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  colorClass?: string;
}

function TrendArrow({ trend }: { trend: 'up' | 'down' | 'neutral' }) {
  if (trend === 'up') {
    return (
      <span className="ml-1 inline-flex items-center text-emerald-400">
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17l9.2-9.2M17 17V7H7" />
        </svg>
      </span>
    );
  }
  if (trend === 'down') {
    return (
      <span className="ml-1 inline-flex items-center text-red-400">
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7l9.2 9.2M17 7v10H7" />
        </svg>
      </span>
    );
  }
  return (
    <span className="ml-1 inline-flex items-center text-slate-500">
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      </svg>
    </span>
  );
}

export function MetricCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  colorClass = 'text-slate-100',
}: MetricCardProps): React.ReactElement {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-sm transition-all duration-200 hover:border-slate-700 hover:bg-slate-900">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        {icon && (
          <span className="rounded-lg bg-slate-800/60 p-2 text-slate-400">
            {icon}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline">
        <span className={`text-3xl font-bold tracking-tight ${colorClass}`}>
          {value}
        </span>
        {trend && <TrendArrow trend={trend} />}
      </div>
      {subtitle && (
        <p className="mt-1.5 text-xs text-slate-500">{subtitle}</p>
      )}
    </div>
  );
}
