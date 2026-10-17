import { z } from 'zod';

export const ProductImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  isPrimary: z.boolean().optional(),
});

export const ProductSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.enum(['football', 'badminton']),
  subcategory: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  images: z.array(ProductImageSchema).min(1),
  specifications: z.record(z.string(), z.string()),
  materials: z.array(z.string()),
  colors: z.array(z.string()),
  customizationOptions: z.array(z.string()),
  minimumOrderQuantity: z.string(),
  packagingOptions: z.array(z.string()),
  leadTime: z.string().optional(),
  confidence: z.enum(['verified', 'likely', 'generic']),
  seoTitle: z.string(),
  seoDescription: z.string(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
});

export type Product = z.infer<typeof ProductSchema>;
export type ProductImage = z.infer<typeof ProductImageSchema>;
