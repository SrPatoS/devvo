import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

export enum TransactionType {
  EARNED = "earned",
  SPENT = "spent",
}

const transactionModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  amount: { type: Number, required: true },
  type: {
    type: String,
    required: true,
    enum: TransactionType,
  },
  reason: { type: String, required: true },
  metadata: { type: Object, required: false, default: {} },
};

export type TransactionModule = {
  userId: string;
  amount: number;
  type: TransactionType;
  reason: string;
  metadata?: Record<string, any>;
} & BaseProperties;

export const TransactionModuleModel = applicationModel<TransactionModule>(
  "transaction",
  transactionModuleSchema
);
