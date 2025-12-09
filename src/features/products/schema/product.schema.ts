import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters long' }),

  description: z.string().min(10, { message: 'Description must be at least 10 characters long' }),

  category: z.string().nonempty(),
  subcategory: z.string().optional(),
  collection: z.string().optional(),

  images: z.array(z.string()).min(1, { message: 'At least one image is required' }),

  stock: z.number().int().nonnegative(),

  specs: z
    .array(
      z.object({
        size: z.string().nonempty(),
        originalPrice: z.number().positive(),
        discountPrice: z.number().positive().optional(),
        colors: z
          .array(
            z.object({
              color: z.string().nonempty(),
              quantity: z.number().int().nonnegative(),
            }),
          )
          .min(1, { message: 'Each spec must have at least 1 color' }),
      }),
    )
    .min(1, { message: 'Product must have at least 1 spec variant' }),
});
