import React from 'react';

interface StatusBadgeProps {
  status: 'healthy' | 'degraded' | 'offline';
}

const statusConfig = {
  healthy: {
    containerClass: 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400',
    dotClass: 'bg-emerald-400',
    pulse: true,
    label: 'Healthy',
  },
  degraded: {
    containerClass: 'bg-amber-500/15 border border-amber-500/30 text-amber-400',
    dotClass: 'bg-amber-400',
    pulse: false,
    label: 'Degraded',
  },
  offline: {
    containerClass: 'bg-red-500/15 border border-red-500/30 text-red-400',
    dotClass: 'bg-red-400',
    pulse: false,
    label: 'Offline',
  },
} as const;

export function StatusBadge({ status }: StatusBadgeProps): React.ReactElement {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${config.containerClass}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        {config.pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${config.dotClass}`}
          />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${config.dotClass}`}
        />
      </span>
      {config.label}
    </span>
  );
}
