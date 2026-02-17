import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const ImageModuleSchema: SchemaDefinition = {
  url: { type: String, required: true }
};

export type ImageModule = {
  url: string;
};

export const ImageModuleModel = applicationModel<ImageModule>(
  "image",
  ImageModuleSchema
);
