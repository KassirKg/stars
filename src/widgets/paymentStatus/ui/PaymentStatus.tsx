'use client';

import { useTranslations } from 'next-intl';

import { isOrderPaid, useOrderStatus, type OrderStatus } from '@/entities/order';
import { Link } from '@/shared/lib/i18n';
import { Loader } from '@/shared/ui';

import styles from './PaymentStatus.module.scss';

interface PaymentStatusProps {
  orderNumber: string;
  initialData?: OrderStatus;
}

export const PaymentStatus = ({ orderNumber, initialData }: PaymentStatusProps) => {
  const t = useTranslations('payment');
  const { data, isPending, isError } = useOrderStatus(orderNumber, { initialData });

  if (!data && isPending) {
    return (
      <section className={styles.card}>
        <Loader size="lg" label={t('loading')} />
      </section>
    );
  }

  const paid = isOrderPaid(data);
  const qr = data?.payment?.qr;

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.orderNumber}>
          {t('orderNumber')}: <span>{orderNumber}</span>
        </p>
      </header>

      {isError && !data ? (
        <div className={styles.block}>
          <p className={styles.error}>{t('error')}</p>
          <Link href="/" className={styles.primaryButton}>
            {t('toHome')}
          </Link>
        </div>
      ) : paid ? (
        <div className={styles.paid}>
          <span className={styles.check} aria-hidden>
            ✓
          </span>
          <h2 className={styles.paidTitle}>{t('paidTitle')}</h2>
          <p className={styles.paidText}>{t('paidText')}</p>
          <Link href="/" className={styles.primaryButton}>
            {t('toHome')}
          </Link>
        </div>
      ) : (
        <div className={styles.pending}>
          {qr ? (
            <>
              <p className={styles.scanHint}>{t('scanToPay')}</p>
              <div className={styles.qrBox}>
                {/* eslint-disable-next-line @next/next/no-img-element -- QR приходит base64 data-URL, next/image для него избыточен */}
                <img
                  className={styles.qr}
                  src={`data:image/png;base64,${qr}`}
                  alt={t('qrAlt')}
                  width={260}
                  height={260}
                />
              </div>
            </>
          ) : (
            <p className={styles.noQr}>{t('noQr')}</p>
          )}

          <p className={styles.processingNote}>{t('processingNote')}</p>

          <Link href="/" className={styles.primaryButton}>
            {t('iPaid')}
          </Link>
        </div>
      )}
    </section>
  );
};
