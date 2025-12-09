import { z } from 'zod';

const OrderStatusEnum = z.enum([
  'PENDING',
  'PAID',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'REFUNDED',
]);

export const OrderSchema = z.object({
  userId: z.string().uuid(),

  publicId: z.string().optional(), // You may auto-generate this (#123456)

  subtotal: z.number().min(0),
  deliveryFee: z.number().min(0).default(0),
  deliveryOption: z.string().optional(),
  paymentMethod: z.string().optional(),
  shippingDetails: z.string().optional(),

  orderTotal: z.number().min(0),

  status: OrderStatusEnum.default('PENDING'),

  items: z.array(
    z.object({
      productId: z.string().uuid().nullable().optional(),

      productName: z.string().min(1),
      productImage: z.string().min(1),
      category: z.string().min(1),

      quantity: z.number().int().min(1),
      price: z.number().min(0),

      reviewed: z.boolean().default(false),
      status: OrderStatusEnum.default('PENDING'),
    }),
  ),

  history: z
    .array(
      z.object({
        status: OrderStatusEnum,
        timestamp: z.date().default(() => new Date()),
      }),
    )
    .optional(),
});

export const UpdateOrderSchema = z.object({
  status: OrderStatusEnum,
});
