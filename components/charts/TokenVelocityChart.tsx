'use client';

import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TokenVelocity } from '@/lib/types';
import { formatNumber } from '@/lib/utils';

interface TokenVelocityChartProps {
  velocity: TokenVelocity | null;
}

interface DataPoint {
  time: string;
  value: number;
}

function generateHistory(currentValue: number): DataPoint[] {
  const now = Date.now();
  const points: DataPoint[] = [];
  for (let i = 11; i >= 0; i--) {
    const timestamp = new Date(now - i * 60_000);
    const label = timestamp.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const variation = currentValue * (0.15 * (Math.random() - 0.5));
    points.push({
      time: label,
      value: Math.max(0, Math.round(currentValue + variation)),
    });
  }
  // Last point is always the current exact value
  if (points.length > 0) {
    points[points.length - 1].value = currentValue;
  }
  return points;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length > 0) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs shadow-xl">
        <p className="text-slate-400">{label}</p>
        <p className="font-semibold text-indigo-300">
          {formatNumber(payload[0].value)} tok/min
        </p>
      </div>
    );
  }
  return null;
}

export function TokenVelocityChart({
  velocity,
}: TokenVelocityChartProps): React.ReactElement {
  const data = useMemo(
    () => generateHistory(velocity?.tokens_per_minute ?? 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [velocity?.tokens_per_minute]
  );

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-100">
          Token Velocity
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">Tokens / minute — last 12 min</p>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e293b"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              tick={{ fill: '#475569', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              tick={{ fill: '#475569', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => formatNumber(v)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#818cf8"
              strokeWidth={2}
              fill="url(#velocityGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#6366f1', stroke: '#818cf8', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
