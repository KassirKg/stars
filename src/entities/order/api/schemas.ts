import { z } from 'zod';

export const orderPaymentSchema = z.object({
  provider: z.string(),
  transactionId: z.string().nullish(),
  status: z.string(),
  /** base64-encoded PNG (without the `data:` prefix) */
  qr: z.string().nullish(),
});

export const orderStatusSchema = z.object({
  order_number: z.string(),
  status: z.string(),
  currency: z.string(),
  total: z.number().nullish(),
  payment: orderPaymentSchema.nullish(),
});

export type OrderPayment = z.infer<typeof orderPaymentSchema>;
export type OrderStatus = z.infer<typeof orderStatusSchema>;
