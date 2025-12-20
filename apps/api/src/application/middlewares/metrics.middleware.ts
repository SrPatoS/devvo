import type { Context, Next } from "hono";
import {
  httpRequestsTotal,
  httpRequestDurationSeconds,
  processCpuUserSecondsTotal,
  processCpuSystemSecondsTotal,
  processMemoryRssBytes
} from "../monitoring/metrics.ts";

export const metricsMiddleware = async (c: Context, next: Next) => {
  const { method, path } = c.req;

  // Ignorar rota de métricas para não sujar os dados
  if (path === "/metrics") {
    return await next();
  }

  const start = performance.now();
  await next();
  const end = performance.now();
  const durationInSeconds = (end - start) / 1000;
  const status = c.res.status.toString();
  const route = c.req.path; // ou c.req.routePath se disponível para pattern da rota

  // Atualiza métricas de requisições
  httpRequestsTotal.inc({ method, route, status });
  httpRequestDurationSeconds.observe({ method, route, status }, durationInSeconds);

  // Atualiza métricas do processo
  const usage = process.cpuUsage();
  processCpuUserSecondsTotal.set(usage.user / 1e6);   // microsegundos → segundos
  processCpuSystemSecondsTotal.set(usage.system / 1e6);
  processMemoryRssBytes.set(process.memoryUsage().rss);
};
