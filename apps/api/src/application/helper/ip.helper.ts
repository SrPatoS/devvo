import type { Context } from "hono";

export const getIpFromContext = (context: Context): string => {
  return (
    context.req.header("x-forwarded-for") ||
    context.req.header("x-real-ip") ||
    context.req.header("cf-connecting-ip") ||
    context.req.header("x-client-ip") ||
    context.req.header("x-forwarded") ||
    context.req.header("forwarded-for") ||
    context.req.header("forwarded") ||
    context.req.header("remote-addr") ||
    "unknown"
  );
};
