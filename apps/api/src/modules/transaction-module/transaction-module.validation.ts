import z from "zod";
import { TransactionType } from "./transaction-module.schema.ts";

export const TransactionCreateValidationSchema = z.object({
  amount: z.number().int().positive(),
  type: z.nativeEnum(TransactionType),
  reason: z.string().min(1),
  metadata: z.record(z.string(), z.any()).optional(),
});

export type TransactionCreateValidation = z.infer<typeof TransactionCreateValidationSchema>;
