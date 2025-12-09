import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z.string().uuid({ message: 'Invalid product ID format' }),

  specId: z.string().uuid({ message: 'Invalid spec ID format' }),

  colorId: z.string().uuid({ message: 'Invalid color ID format' }),

  quantity: z.number().int().min(1, { message: 'Quantity must be at least 1' }),
});
