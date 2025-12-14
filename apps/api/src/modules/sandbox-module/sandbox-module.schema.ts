import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const sandboxModuleSchema: SchemaDefinition = {
  name: { type: String, required: true }
};

export type SandboxModule = {
  name: string;
};

export const SandboxModuleModel = applicationModel<SandboxModule>(
  "sandbox",
  sandboxModuleSchema
);
