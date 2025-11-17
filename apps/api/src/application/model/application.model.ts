import { model, type Model, Schema, type SchemaDefinition } from "mongoose";
import { uuid } from "../helper/uuid.helper.ts";

export type BaseProperties = {
  _id: string;
  isActive: boolean;
  updatedAt: Date;
  createdAt: Date;
};

export const applicationModel = <T>(
  collection: string,
  schema: SchemaDefinition,
  hash: boolean = false
): Model<T> => {
  const baseProperties: SchemaDefinition = {
    _id: { type: String, default: uuid() },
    isActive: { type: Boolean, default: true },
  };

  const hashProperty: SchemaDefinition = {
    hash: { type: String, required: true, unique: true },
  };

  const finalSchema = new Schema(
    { ...baseProperties, ...schema, ...(hash ? hashProperty : {}) },
    { timestamps: true, versionKey: false }
  );

  return model<BaseProperties & T>(collection, finalSchema, collection);
};
