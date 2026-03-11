import z from "zod";
import { StoreItemType } from "./store-module.schema.ts";

export const StoreItemCreateValidationSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.number().int().nonnegative(),
  type: z.nativeEnum(StoreItemType),
  icon: z.string().min(1),
  metadata: z.record(z.string(), z.any()).optional(),
});

export const StoreItemPurchaseValidationSchema = z.object({
  itemId: z.string().min(1),
});

export type StoreItemCreateValidation = z.infer<typeof StoreItemCreateValidationSchema>;
export type StoreItemPurchaseValidation = z.infer<typeof StoreItemPurchaseValidationSchema>;
