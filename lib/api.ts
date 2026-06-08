import type { ServiceHealth, MetricSummary, TokenVelocity, DashboardData } from './types';

const GATEWAY_URL =
  process.env.NEXT_PUBLIC_GATEWAY_URL ?? 'http://localhost:8080';
const ORCHESTRATOR_URL =
  process.env.NEXT_PUBLIC_ORCHESTRATOR_URL ?? 'http://localhost:8000';
const TELEMETRY_URL =
  process.env.NEXT_PUBLIC_TELEMETRY_URL ?? 'http://localhost:8001';

const SERVICES = [
  { name: 'Gateway', url: GATEWAY_URL, engine: 'nginx/fastapi', version: '1.0.0' },
  { name: 'Orchestrator', url: ORCHESTRATOR_URL, engine: 'python/asyncio', version: '1.0.0' },
  { name: 'Telemetry', url: TELEMETRY_URL, engine: 'python/fastapi', version: '1.0.0' },
] as const;

export async function fetchServiceHealth(
  name: string,
  url: string
): Promise<ServiceHealth> {
  const start = Date.now();
  try {
    const res = await fetch(`${url}/health`, {
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });
    const latency_ms = Date.now() - start;

    if (!res.ok) {
      return {
        name,
        url,
        status: 'degraded',
        engine: 'unknown',
        version: 'unknown',
        uptime_seconds: 0,
        latency_ms,
      };
    }

    const data = await res.json();
    return {
      name,
      url,
      status: data.status ?? 'healthy',
      engine: data.engine ?? 'unknown',
      version: data.version ?? 'unknown',
      uptime_seconds: data.uptime_seconds ?? 0,
      active_connections: data.active_connections,
      redis_status: data.redis_status,
      latency_ms,
    };
  } catch {
    return {
      name,
      url,
      status: 'offline',
      engine: 'unknown',
      version: 'unknown',
      uptime_seconds: 0,
      latency_ms: Date.now() - start,
    };
  }
}

export async function fetchAllServiceHealth(): Promise<ServiceHealth[]> {
  try {
    return await Promise.all(
      SERVICES.map((s) => fetchServiceHealth(s.name, s.url))
    );
  } catch {
    return [];
  }
}

export async function fetchMetricSummary(): Promise<MetricSummary[]> {
  try {
    const res = await fetch(`${TELEMETRY_URL}/metrics/summary`, {
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : (data.data ?? []);
  } catch {
    return [];
  }
}

export async function fetchTokenVelocity(
  windowMinutes: number = 5
): Promise<TokenVelocity> {
  const defaultVelocity: TokenVelocity = {
    window_minutes: windowMinutes,
    total_tokens: 0,
    tokens_per_minute: 0,
    frames_per_minute: 0,
  };
  try {
    const res = await fetch(
      `${TELEMETRY_URL}/metrics/velocity?window=${windowMinutes}`,
      {
        signal: AbortSignal.timeout(5000),
        cache: 'no-store',
      }
    );
    if (!res.ok) return defaultVelocity;
    const data = await res.json();
    return {
      window_minutes: data.window_minutes ?? windowMinutes,
      total_tokens: data.total_tokens ?? 0,
      tokens_per_minute: data.tokens_per_minute ?? 0,
      frames_per_minute: data.frames_per_minute ?? 0,
    };
  } catch {
    return defaultVelocity;
  }
}

export async function fetchErrorRate(): Promise<number> {
  try {
    const res = await fetch(`${TELEMETRY_URL}/metrics/error-rate`, {
      signal: AbortSignal.timeout(5000),
      cache: 'no-store',
    });
    if (!res.ok) return 0;
    const data = await res.json();
    return typeof data.error_rate === 'number' ? data.error_rate : 0;
  } catch {
    return 0;
  }
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const [services, metrics, velocity, error_rate] = await Promise.all([
    fetchAllServiceHealth(),
    fetchMetricSummary(),
    fetchTokenVelocity(),
    fetchErrorRate(),
  ]);

  return {
    services,
    metrics,
    velocity,
    error_rate,
    last_updated: new Date().toISOString(),
  };
}
