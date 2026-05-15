// pages/confirmation.js
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { trackPageView } from '../lib/dataLayer';
import styles from './confirmation.module.css';

export default function Confirmation() {
  const router = useRouter();
  const { orderId, total } = router.query;

  useEffect(() => {
    trackPageView('/confirmation', 'Order Confirmed — Brainstore');
  }, []);

  return (
    <main className={styles.main}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.icon}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <p className={styles.label}>Order Confirmed</p>
        <h1 className={styles.title}>Thank you!</h1>
        <p className={styles.sub}>
          Your order <strong>{orderId}</strong> has been placed successfully.<br />
          We'll send a confirmation to your email shortly.
        </p>
        {total && (
          <div className={styles.totalBox}>
            <span>Order Total</span>
            <strong>${parseFloat(total).toFixed(2)}</strong>
          </div>
        )}
        <div className={styles.steps}>
          <div className={styles.stepBox}>
            <span>1</span>
            <p>Order confirmed</p>
          </div>
          <div className={styles.stepLine} />
          <div className={styles.stepBox}>
            <span>2</span>
            <p>Processing</p>
          </div>
          <div className={styles.stepLine} />
          <div className={styles.stepBox}>
            <span>3</span>
            <p>Shipped</p>
          </div>
          <div className={styles.stepLine} />
          <div className={styles.stepBox}>
            <span>4</span>
            <p>Delivered</p>
          </div>
        </div>
        <Link href="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </main>
  );
}
