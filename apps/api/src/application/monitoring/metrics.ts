import {
  Registry,
  collectDefaultMetrics,
  Counter,
  Histogram,
  Gauge,
} from "prom-client";

const register = new Registry();
collectDefaultMetrics({ register });

// Helper seguro para Gauge
function getOrCreateGauge(name: string, help: string): Gauge {
  const existing = register.getSingleMetric(name);
  if (existing) return existing as Gauge;
  return new Gauge({ name, help, registers: [register] });
}

// Métricas HTTP
export const httpRequestsTotal = new Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["method", "route", "status"],
  registers: [register],
});

export const httpRequestDurationSeconds = new Histogram({
  name: "http_request_duration_seconds",
  help: "Duration of HTTP requests in seconds",
  labelNames: ["method", "route", "status"],
  buckets: [0.05, 0.1, 0.3, 0.5, 0.7, 1, 3, 5],
  registers: [register],
});

// Métricas do sistema
export const processCpuUserSecondsTotal = getOrCreateGauge(
  "process_cpu_user_seconds_total",
  "User CPU time in seconds"
);

export const processCpuSystemSecondsTotal = getOrCreateGauge(
  "process_cpu_system_seconds_total",
  "System CPU time in seconds"
);

export const processMemoryRssBytes = getOrCreateGauge(
  "process_resident_memory_bytes",
  "Resident memory size in bytes"
);

export { register };
