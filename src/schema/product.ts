import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(1, "Product name is required"),
  description: z.string().trim().min(1, "Description is required"),
  price: z.coerce.number().nonnegative("Price must be 0 or greater"),
  category: z.string().trim().min(1, "Category is required"),
  image: z.string().trim().min(1, "Image URL is required"),
  stock: z.coerce.number().int().nonnegative().default(0),
  brand: z.string().trim().optional(),
  rating: z.coerce.number().min(0).max(5).default(0),
  isAvailable: z.boolean().default(true),
});

export const updateProductSchema = productSchema.partial();

export type ProductInput = z.infer<typeof productSchema>;
