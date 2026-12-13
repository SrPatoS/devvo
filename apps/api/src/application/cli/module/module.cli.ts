import fs from "fs";
import path from "path";

const inputArg = process.argv[2];

if (!inputArg) {
  console.error("❌ Você precisa passar o nome do módulo!");
  console.error("   Exemplo: bun run create-module auth ou bun run create-module blog/post");
  process.exit(1);
}

const parts = inputArg.split("/");
const moduleName = parts.pop() as string;
const parentDir = parts.join("/");

// Nomes transformados
const modulePascal = toPascalCase(moduleName); // UnitReport
const moduleCamel = toCamelCase(moduleName); // unitReport
const moduleKebab = `${moduleName}-module`; // unit-report-module

// Caminho base do projeto
const baseDir = path.join(process.cwd(), "src", "modules", parentDir, moduleKebab);
const useCasesDir = path.join(baseDir, "use-cases");

if (fs.existsSync(baseDir)) {
  console.error(`❌ O módulo "${moduleKebab}" já existe em "${parentDir}".`);
  process.exit(1);
}

fs.mkdirSync(useCasesDir, { recursive: true });

// ======================
// CONTEÚDOS PADRÃO
// ======================

const controllerContent = `import type { Context } from "hono";
import { getIpFromContext } from "../../application/helper/ip.helper.ts";

export class ${modulePascal}ModuleController {
  async example(context: Context) {
    const body = await context.req.json();
    const ip = getIpFromContext(context);
    const result = {
      message: "Exemplo de endpoint para ${moduleKebab}",
      data: body,
      ip,
    };
    return context.json(result);
  }
}
`;

const routeContent = `import { Hono } from "hono";
import { ${modulePascal}ModuleController } from "./${moduleKebab}.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { ${modulePascal}ExampleValidationSchema } from "./${moduleKebab}.validation.ts";

export const ${moduleCamel}ModuleRoute = new Hono();
const controller = new ${modulePascal}ModuleController();

${moduleCamel}ModuleRoute.post(
  "/example",
  validationMiddleware(${modulePascal}ExampleValidationSchema),
  controller.example.bind(controller)
);
`;

const schemaContent = `import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const ${moduleCamel}ModuleSchema: SchemaDefinition = {
  name: { type: String, required: true }
};

export type ${modulePascal}Module = {
  name: string;
};

export const ${modulePascal}ModuleModel = applicationModel<${modulePascal}Module>(
  "${moduleName}",
  ${moduleCamel}ModuleSchema
);
`;

const validationContent = `import z from "zod";

export const ${modulePascal}ExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type ${modulePascal}ExampleValidation = z.infer<typeof ${modulePascal}ExampleValidationSchema>;
`;

// ======================
// CRIAÇÃO DOS ARQUIVOS
// ======================

fs.writeFileSync(
  path.join(baseDir, `${moduleKebab}.controller.ts`),
  controllerContent
);
fs.writeFileSync(path.join(baseDir, `${moduleKebab}.route.ts`), routeContent);
fs.writeFileSync(path.join(baseDir, `${moduleKebab}.schema.ts`), schemaContent);
fs.writeFileSync(
  path.join(baseDir, `${moduleKebab}.validation.ts`),
  validationContent
);

const cacheContent = `import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class ${modulePascal}ModuleCache extends DragonflyDbBase {
  constructor() {
    super("${moduleKebab}");
  }
}
`;

fs.writeFileSync(path.join(baseDir, `${moduleKebab}.cache.ts`), cacheContent);

console.log(`✅ Módulo "${moduleKebab}" criado com sucesso!`);

// ======================
// FUNÇÕES DE CONVERSÃO
// ======================

function toPascalCase(str: string) {
  return str
    .split(/[-_]/g)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

function toCamelCase(str: string) {
  const pascal = toPascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}
