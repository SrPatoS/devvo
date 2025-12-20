import type { Context, Next } from "hono";
import {
  httpRequestsTotal,
  httpRequestDurationSeconds,
} from "../monitoring/metrics.ts";

export const metricsMiddleware = async (c: Context, next: Next) => {
  const { method, path } = c.req;

  if (path === "/metrics") {
    return await next();
  }

  const start = performance.now();
  await next();
  const end = performance.now();
  const durationInSeconds = (end - start) / 1000;
  const status = c.res.status.toString();
  const route = c.req.path;

  httpRequestsTotal.inc({ method, route, status });
  httpRequestDurationSeconds.observe(
    { method, route, status },
    durationInSeconds
  );
};
