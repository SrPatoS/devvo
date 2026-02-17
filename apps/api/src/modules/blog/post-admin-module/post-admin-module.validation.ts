import z from "zod";

export const BlogPostCreateValidationSchema = z.object({
  title: z.string().min(3),
  summary: z.string().min(10),
  content: z.string().min(10),
  category: z.string(),
  tags: z.array(z.string()).optional(),
  coverImage: z.string().url().optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
  slug: z.string().optional(),
});

export type BlogPostCreateValidation = z.infer<typeof BlogPostCreateValidationSchema>;

export const BlogPostUpdateValidationSchema = BlogPostCreateValidationSchema.partial();
export type BlogPostUpdateValidation = z.infer<typeof BlogPostUpdateValidationSchema>;
