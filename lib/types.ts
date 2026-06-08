export interface ServiceHealth {
  name: string;
  url: string;
  status: 'healthy' | 'degraded' | 'offline';
  engine: string;
  version: string;
  uptime_seconds: number;
  active_connections?: number;
  redis_status?: string;
  latency_ms: number;
}

export interface MetricSummary {
  source_app: string;
  total_frames: number;
  total_tokens: number;
  avg_batch_size: number;
  avg_latency_ms: number;
}

export interface TokenVelocity {
  window_minutes: number;
  total_tokens: number;
  tokens_per_minute: number;
  frames_per_minute: number;
}

export interface DashboardData {
  services: ServiceHealth[];
  metrics: MetricSummary[];
  velocity: TokenVelocity;
  error_rate: number;
  last_updated: string;
}
