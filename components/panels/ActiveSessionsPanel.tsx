import React from 'react';
import type { MetricSummary } from '@/lib/types';
import { formatNumber } from '@/lib/utils';

interface ActiveSessionsPanelProps {
  metrics: MetricSummary[];
}

export function ActiveSessionsPanel({
  metrics,
}: ActiveSessionsPanelProps): React.ReactElement {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-100">
          Active Sessions
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Per-app telemetry summary
        </p>
      </div>

      {metrics.length === 0 ? (
        <div className="flex h-40 flex-col items-center justify-center gap-2">
          <svg
            className="h-8 w-8 text-slate-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <p className="text-sm text-slate-500">No active sessions</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-800/40">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                  Source App
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-400">
                  Frames
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-400">
                  Tokens
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-400">
                  Avg Batch
                </th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-400">
                  Avg Latency
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {metrics.map((metric, idx) => (
                <tr
                  key={metric.source_app}
                  className={`transition-colors hover:bg-slate-800/30 ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-slate-800/10'
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-indigo-400" />
                      <span className="font-medium text-slate-200">
                        {metric.source_app}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-300">
                    {formatNumber(metric.total_frames)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-300">
                    {formatNumber(metric.total_tokens)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-slate-300">
                    {metric.avg_batch_size.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-mono text-xs ${
                        metric.avg_latency_ms < 100
                          ? 'text-emerald-400'
                          : metric.avg_latency_ms < 500
                          ? 'text-amber-400'
                          : 'text-red-400'
                      }`}
                    >
                      {metric.avg_latency_ms.toFixed(1)}ms
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
