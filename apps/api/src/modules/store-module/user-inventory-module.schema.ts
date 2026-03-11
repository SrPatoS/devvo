import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

const userInventoryModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  itemId: { type: String, required: true, index: true },
  purchasedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }, // e.g. for chosen theme
};

export type UserInventoryModule = {
  userId: string;
  itemId: string;
  purchasedAt: Date;
  isActive: boolean;
} & BaseProperties;

export const UserInventoryModuleModel = applicationModel<UserInventoryModule>(
  "user_inventory",
  userInventoryModuleSchema
);
