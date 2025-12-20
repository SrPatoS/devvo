import type { Context, Next } from "hono";
import { httpRequestsTotal, httpRequestDurationSeconds } from "../monitoring/metrics.ts";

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

  // Usamos path como rota. Em Hono, para pegar o pattern da rota (ex: /user/:id) 
  // poderíamos usar c.req.routePath se disponível em versões recentes, 
  // mas aqui simplificaremos com path ou fallback.
  const route = c.req.path;

  httpRequestsTotal.inc({ method, route, status });
  httpRequestDurationSeconds.observe({ method, route, status }, durationInSeconds);
};
