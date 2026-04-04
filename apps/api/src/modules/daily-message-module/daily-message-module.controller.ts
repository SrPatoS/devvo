import type { Context } from "hono";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";

export class DailyMessageModuleController {
  async example(context: Context) {
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = {
      message: "Exemplo de endpoint para daily-message-module",
      data: body,
      ip,
    };
    return context.json(result);
  }
}
