import { type OrderStatus } from '../api/schemas';

const PAID_PAYMENT_STATUSES = new Set([
  'paid',
  'success',
  'succeeded',
  'approved',
  'completed',
  'confirmed',
]);

const normalize = (value: string | null | undefined): string =>
  (value ?? '').toLowerCase().replace(/[\s_-]+/g, '');

/** Единое место, где решаем, что заказ оплачен — статусы бэка не нормализованы. */
export const isOrderPaid = (order: OrderStatus | undefined | null): boolean => {
  if (!order) return false;

  const orderStatus = normalize(order.status);
  if (orderStatus === 'paid' || orderStatus === 'success') return true;

  const paymentStatus = (order.payment?.status ?? '').toLowerCase();
  return PAID_PAYMENT_STATUSES.has(paymentStatus);
};
