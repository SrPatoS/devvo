import { model, type Model, Schema, type SchemaDefinition } from "mongoose";
import { uuid } from "../helper/uuid.helper.ts";

type BaseProperties = {
  _id: string;
  isActive: boolean;
};

export const applicationModel = <T>(
  collection: string,
  schema: SchemaDefinition
): Model<T> => {
  const baseProperties: SchemaDefinition = {
    _id: { type: String, default: uuid() },
    isActive: { type: Boolean, default: true },
  };

  const finalSchema = new Schema(
    { ...baseProperties, ...schema },
    { timestamps: true, versionKey: false }
  );

  return model<BaseProperties & T>(collection, finalSchema, collection);
};
