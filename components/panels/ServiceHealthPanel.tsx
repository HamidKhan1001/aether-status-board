import React from 'react';
import type { ServiceHealth } from '@/lib/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDuration, formatLatency, getLatencyColorClass } from '@/lib/utils';

interface ServiceHealthPanelProps {
  services: ServiceHealth[];
}

function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="h-5 w-28 rounded bg-slate-800" />
        <div className="h-6 w-16 rounded-full bg-slate-800" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-36 rounded bg-slate-800" />
        <div className="h-3 w-24 rounded bg-slate-800" />
        <div className="h-3 w-20 rounded bg-slate-800" />
      </div>
    </div>
  );
}

interface ServiceCardProps {
  service: ServiceHealth;
}

function ServiceCard({ service }: ServiceCardProps) {
  const latencyClass = getLatencyColorClass(service.latency_ms);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-200 hover:border-slate-700">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">{service.name}</h3>
          <p className="mt-0.5 text-xs text-slate-500">{service.url}</p>
        </div>
        <StatusBadge status={service.status} />
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Engine</span>
          <span className="font-medium text-slate-300">{service.engine}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Version</span>
          <span className="font-mono text-slate-300">{service.version}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Uptime</span>
          <span className="font-medium text-slate-300">
            {formatDuration(service.uptime_seconds)}
          </span>
        </div>
        {service.active_connections !== undefined && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Connections</span>
            <span className="font-medium text-slate-300">
              {service.active_connections}
            </span>
          </div>
        )}
        {service.redis_status && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Redis</span>
            <span
              className={`font-medium ${
                service.redis_status === 'connected'
                  ? 'text-emerald-400'
                  : 'text-red-400'
              }`}
            >
              {service.redis_status}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-slate-500">Latency</span>
        <span
          className={`rounded-full border px-2 py-0.5 text-xs font-medium ${latencyClass}`}
        >
          {formatLatency(service.latency_ms)}
        </span>
      </div>
    </div>
  );
}

export function ServiceHealthPanel({
  services,
}: ServiceHealthPanelProps): React.ReactElement {
  const isLoading = services.length === 0;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Service Health
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Real-time status of all mesh services
          </p>
        </div>
        {!isLoading && (
          <span className="text-xs text-slate-500">
            {services.filter((s) => s.status === 'healthy').length}/{services.length} healthy
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {isLoading
          ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
          : services.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
      </div>
    </div>
  );
}
