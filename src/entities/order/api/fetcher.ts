import { apiCall, httpWithLocale, unwrapPayload } from '@/shared/api';

import { orderStatusSchema, type OrderStatus } from './schemas';

export const fetchOrderStatus = async (locale: string, orderNumber: string): Promise<OrderStatus> =>
  apiCall(async () => {
    const raw = await httpWithLocale(locale)<unknown>(`/order/${encodeURIComponent(orderNumber)}`, {
      cache: 'no-store',
    });
    return orderStatusSchema.parse(unwrapPayload(raw));
  });
