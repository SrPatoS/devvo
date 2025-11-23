import { Hono } from "hono";
import { ReferenceModuleController } from "./src/modules/reference-module/reference-module.controller.ts";

const app = new Hono();
const controller = new ReferenceModuleController();

app.get("/reference", (c) => controller.getReferences(c));

const req = new Request("http://localhost/reference");
const res = await app.fetch(req);
const data = await res.json();

console.log(JSON.stringify(data, null, 2));
process.exit(0);
