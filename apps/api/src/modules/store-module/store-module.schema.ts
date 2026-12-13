import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

export enum StoreItemType {
  THEME = "theme",
  CONSUMABLE = "consumable", // e.g. streak freeze, heart refill
  AVATAR = "avatar",
}

const storeModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  type: {
    type: String,
    required: true,
    enum: StoreItemType,
  },
  icon: { type: String, required: true },
  metadata: { type: Object, required: false, default: {} },
  isActive: { type: Boolean, default: true },
};

export type StoreModule = {
  title: string;
  description: string;
  price: number;
  type: StoreItemType;
  icon: string;
  metadata?: Record<string, any>;
  isActive: boolean;
} & BaseProperties;

export const StoreModuleModel = applicationModel<StoreModule>(
  "store",
  storeModuleSchema
);
