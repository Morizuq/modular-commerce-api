import { z } from 'zod';

export const paymentSchema = z.object({
  totalAmount: z.number().min(0, { message: 'Total amount must be non-negative' }),
  deliveryFee: z.number().min(0, { message: 'Delivery fee must be non-negative' }),
  deliveryOption: z.string().nonempty({ message: 'Delivery option is required' }),
  shippingDetailsId: z.string().nonempty({ message: 'Shipping details ID is required' }),
});
