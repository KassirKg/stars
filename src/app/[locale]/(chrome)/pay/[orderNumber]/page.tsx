import { notFound } from 'next/navigation';

import { getTranslations, setRequestLocale } from 'next-intl/server';

import { fetchOrderStatus } from '@/entities/order/server';
import { ApiError } from '@/shared/api';
import { decodeRouteParam } from '@/shared/lib';
import { assertLocale } from '@/shared/lib/i18n';
import { PaymentStatus } from '@/widgets/paymentStatus';

import styles from './PayPage.module.scss';

import type { Metadata } from 'next';

interface PayPageProps {
  params: Promise<{ locale: string; orderNumber: string }>;
}

export const generateMetadata = async ({ params }: PayPageProps): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'payment' });

  return {
    title: t('metaTitle'),
    robots: { index: false, follow: false },
  };
};

const PayPage = async ({ params }: PayPageProps) => {
  const { locale, orderNumber: rawOrderNumber } = await params;
  const orderNumber = decodeRouteParam(rawOrderNumber);
  assertLocale(locale);
  setRequestLocale(locale);

  let order;
  try {
    order = await fetchOrderStatus(locale, orderNumber);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  return (
    <div className={styles.root}>
      <PaymentStatus orderNumber={orderNumber} initialData={order} />
    </div>
  );
};

export default PayPage;
