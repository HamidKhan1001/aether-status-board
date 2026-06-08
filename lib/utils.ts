export function formatNumber(n: number): string {
  if (n >= 1_000_000_000) {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(n);
  }
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(1)}M`;
  }
  if (n >= 1_000) {
    return `${(n / 1_000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat('en-US').format(n);
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${Math.floor(seconds)}s`;
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function formatLatency(ms: number): string {
  if (ms < 1) return '< 1ms';
  if (ms < 1000) return `${ms.toFixed(1)}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'healthy':
      return 'text-emerald-400';
    case 'degraded':
      return 'text-amber-400';
    case 'offline':
      return 'text-red-400';
    default:
      return 'text-slate-400';
  }
}

export function getStatusDot(status: string): string {
  switch (status) {
    case 'healthy':
      return '🟢';
    case 'degraded':
      return '🟡';
    case 'offline':
      return '🔴';
    default:
      return '⚪';
  }
}

export function getLatencyColorClass(ms: number): string {
  if (ms < 100) return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
  if (ms < 500) return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
  return 'bg-red-500/20 text-red-400 border-red-500/30';
}

export function getErrorRateColorClass(rate: number): string {
  if (rate < 1) return 'text-emerald-400';
  if (rate < 5) return 'text-amber-400';
  return 'text-red-400';
}
