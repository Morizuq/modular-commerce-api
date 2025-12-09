import { z } from 'zod';

export const ShippingDetailsSchema = z.object({
  addressLine: z.string().min(1, 'Address line is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  phone: z.string().min(1, 'Phone number is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required'),
  notes: z.string().optional(),
});
