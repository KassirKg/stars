'use client';

import { useQuery } from '@tanstack/react-query';
import { useLocale } from 'next-intl';

import { fetchOrderStatus } from './fetcher';
import { orderKeys } from './keys';
import { type OrderStatus } from './schemas';
import { isOrderPaid } from '../lib/isOrderPaid';

const POLL_INTERVAL_MS = 4000;

interface UseOrderStatusOptions {
  initialData?: OrderStatus;
}

export const useOrderStatus = (orderNumber: string, options: UseOrderStatusOptions = {}) => {
  const locale = useLocale();

  return useQuery<OrderStatus>({
    queryKey: orderKeys.status(locale, orderNumber),
    queryFn: () => fetchOrderStatus(locale, orderNumber),
    initialData: options.initialData,
    enabled: Boolean(orderNumber),
    refetchInterval: (query) => (isOrderPaid(query.state.data) ? false : POLL_INTERVAL_MS),
    refetchIntervalInBackground: true,
  });
};
