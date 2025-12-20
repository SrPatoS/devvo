import {
  Registry,
  collectDefaultMetrics,
  Counter,
  Histogram,
  Gauge,
} from "prom-client";

const register = new Registry();
collectDefaultMetrics({ register });

// Helper para criar métricas só se não existirem
function createGauge(name: string, help: string) {
  return (
    (register.getSingleMetric(name) as Gauge) ||
    new Gauge({ name, help, registers: [register] })
  );
}

function createCounter(name: string, help: string, labels: string[]) {
  return (
    (register.getSingleMetric(name) as Counter) ||
    new Counter({ name, help, labelNames: labels, registers: [register] })
  );
}

function createHistogram(
  name: string,
  help: string,
  labels: string[],
  buckets: number[]
) {
  return (
    (register.getSingleMetric(name) as Histogram) ||
    new Histogram({
      name,
      help,
      labelNames: labels,
      buckets,
      registers: [register],
    })
  );
}

// Métricas HTTP
export const httpRequestsTotal = createCounter(
  "http_requests_total",
  "Total number of HTTP requests",
  ["method", "route", "status"]
);
export const httpRequestDurationSeconds = createHistogram(
  "http_request_duration_seconds",
  "Duration of HTTP requests in seconds",
  ["method", "route", "status"],
  [0.05, 0.1, 0.3, 0.5, 0.7, 1, 3, 5]
);

// Métricas do sistema
export const processCpuUserSecondsTotal = createGauge(
  "process_cpu_user_seconds_total",
  "User CPU time in seconds"
);
export const processCpuSystemSecondsTotal = createGauge(
  "process_cpu_system_seconds_total",
  "System CPU time in seconds"
);
export const processMemoryRssBytes = createGauge(
  "process_resident_memory_bytes",
  "Resident memory size in bytes"
);

export { register };
