# Aether Status Board

**Internal Ops Control Center for Project Aether — Distributed Agent Orchestration Mesh**

Real-time operational dashboard built with Next.js 14, displaying live metrics from the telemetry pipeline API across all mesh services.

---

## Dashboard Layout (ASCII Mockup)

```
╔══════════════════════════════════════════════════════════════════════════╗
║  ⬡ Aether Ops Control Center          Last updated 14:32:07  [Refresh] ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐         ║
║  │ Active Sessions │  │ Total Tokens    │  │  Error Rate     │         ║
║  │     12          │  │   4.2M          │  │   0.03%         │         ║
║  │ Unique src apps │  │ Cumulative      │  │ Within nominal  │         ║
║  └─────────────────┘  └─────────────────┘  └─────────────────┘         ║
║                                                                          ║
║  ┌────────────────────── Service Health ──────────────────────────────┐  ║
║  │  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐          │  ║
║  │  │  Gateway     │   │ Orchestrator │   │  Telemetry   │          │  ║
║  │  │  ● Healthy   │   │  ● Healthy   │   │  ● Healthy   │          │  ║
║  │  │  nginx/...   │   │  python/...  │   │  python/...  │          │  ║
║  │  │  Uptime: 2d  │   │  Uptime: 2d  │   │  Uptime: 2d  │          │  ║
║  │  │  Latency: 4ms│   │  Latency: 6ms│   │  Latency: 3ms│          │  ║
║  │  └──────────────┘   └──────────────┘   └──────────────┘          │  ║
║  └────────────────────────────────────────────────────────────────────┘  ║
║                                                                          ║
║  ┌─── Token Velocity ────────────────┐  ┌─── Error Rate & Velocity ──┐  ║
║  │  ▁▂▃▄▅▆▅▇█▇▆▅  tokens/min        │  │  Error    │  Throughput    │  ║
║  │  Area chart (last 12 min)         │  │  0.03%    │  12.4K tok/min │  ║
║  │  indigo gradient fill             │  │  (gauge)  │               │  ║
║  └───────────────────────────────────┘  └────────────────────────────┘  ║
║                                                                          ║
║  ┌─── Session Activity ──────────────┐  ┌─── Active Sessions Table ──┐  ║
║  │  Bar chart: frames per source app │  │  App  Frames Tokens  Lat   │  ║
║  │  ████ agent-alpha                 │  │  α    1.2K   4.2M   12ms  │  ║
║  │  ██   agent-beta                  │  │  β    800    2.1M   18ms  │  ║
║  │  ███  agent-gamma                 │  │  γ    950    3.4M   9ms   │  ║
║  └───────────────────────────────────┘  └────────────────────────────┘  ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

## Prerequisites

- Node.js 18.17.0 or later
- npm 9+ or yarn 1.22+
- Project Aether backend services running (Gateway, Orchestrator, Telemetry)

---

## Quickstart

```bash
# 1. Clone and enter the directory
cd aether-status-board

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.local.example .env.local
# Edit .env.local with your service URLs

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it will redirect to `/dashboard`.

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_GATEWAY_URL` | `http://localhost:8080` | API Gateway (nginx/fastapi reverse proxy) |
| `NEXT_PUBLIC_ORCHESTRATOR_URL` | `http://localhost:8000` | Agent Orchestrator service |
| `NEXT_PUBLIC_TELEMETRY_URL` | `http://localhost:8001` | Telemetry Pipeline API |

All variables are prefixed with `NEXT_PUBLIC_` so they are available client-side.

---

## Component Architecture

### Hooks (data layer)

| Hook | Data Source | Refresh Interval |
|---|---|---|
| `useMetrics` | `fetchDashboardData()` | 10 seconds |
| `useServiceHealth` | `fetchAllServiceHealth()` | 15 seconds |
| `useAutoRefresh` | Internal timer | Configurable (default 10s) |

### Panels

| Component | Data Source | Description |
|---|---|---|
| `ServiceHealthPanel` | `GET /health` (all 3 services) | Service status cards with latency, uptime, Redis status |
| `ActiveSessionsPanel` | `GET /metrics/summary` | Table of per-app telemetry |
| `ErrorRatePanel` | `GET /metrics/error-rate` + `/metrics/velocity` | Gauge + throughput side-by-side |

### Charts

| Component | Data Source | Library |
|---|---|---|
| `TokenVelocityChart` | `GET /metrics/velocity` | recharts AreaChart |
| `SessionActivityChart` | `GET /metrics/summary` | recharts BarChart |

### UI Primitives

| Component | Description |
|---|---|
| `MetricCard` | Stat card with title, value, trend arrow, optional icon |
| `StatusBadge` | Pill badge: healthy (green, pulsing), degraded (yellow), offline (red) |
| `LoadingSpinner` | Animated spinner with optional label, three sizes |

---

## API Dependencies

| Backend Endpoint | Called By | Method |
|---|---|---|
| `{GATEWAY_URL}/health` | `ServiceHealthPanel` | GET |
| `{ORCHESTRATOR_URL}/health` | `ServiceHealthPanel` | GET |
| `{TELEMETRY_URL}/health` | `ServiceHealthPanel` | GET |
| `{TELEMETRY_URL}/metrics/summary` | `ActiveSessionsPanel`, `SessionActivityChart` | GET |
| `{TELEMETRY_URL}/metrics/velocity` | `TokenVelocityChart`, `ErrorRatePanel` | GET |
| `{TELEMETRY_URL}/metrics/error-rate` | `ErrorRatePanel`, header metric card | GET |

All API calls use `AbortSignal.timeout(5000)` and return safe defaults on failure — the dashboard never crashes due to a backend outage.

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel deploy

# Set env vars in Vercel dashboard or via CLI:
vercel env add NEXT_PUBLIC_GATEWAY_URL
vercel env add NEXT_PUBLIC_ORCHESTRATOR_URL
vercel env add NEXT_PUBLIC_TELEMETRY_URL
```

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t aether-status-board .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_GATEWAY_URL=http://gateway:8080 \
  -e NEXT_PUBLIC_ORCHESTRATOR_URL=http://orchestrator:8000 \
  -e NEXT_PUBLIC_TELEMETRY_URL=http://telemetry:8001 \
  aether-status-board
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS 3.4 |
| Charts | Recharts 2.12 |
| Font | Inter (Google Fonts) |
| Runtime | Node.js 18+ |

---

*Project Aether — Internal use only.*
