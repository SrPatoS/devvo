import z from "zod";

export const BannerCompleteValidationSchema = z.object({
  bannerId: z.string().min(1),
});

export type BannerCompleteValidation = z.infer<
  typeof BannerCompleteValidationSchema
>;
