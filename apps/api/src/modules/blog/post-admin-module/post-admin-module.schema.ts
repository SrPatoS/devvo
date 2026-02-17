import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const postAdminModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
};

export type PostAdminModule = {
  name: string;
};

export const PostAdminModuleModel = applicationModel<PostAdminModule>(
  "post-admin",
  postAdminModuleSchema
);
