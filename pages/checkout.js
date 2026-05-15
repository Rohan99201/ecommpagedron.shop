// pages/checkout.js
import { useState, useEffect } from 'react';
import { useCart } from '../lib/CartContext';
import {
  trackPageView,
  trackAddShippingInfo,
  trackAddPaymentInfo,
  trackPurchase,
} from '../lib/dataLayer';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from './checkout.module.css';

const STEPS = ['Shipping', 'Payment', 'Review'];

function genOrderId() {
  return 'BRN-' + Math.random().toString(36).substring(2, 9).toUpperCase();
}

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [orderId] = useState(genOrderId);
  const [shipping, setShipping] = useState({
    name: '', email: '', address: '', city: '', zip: '', country: 'US',
    tier: 'standard',
  });
  const [payment, setPayment] = useState({ type: 'card', number: '', expiry: '', cvv: '' });

  const shippingCost = subtotal >= 200 ? 0 : 9.99;
  const total = subtotal + shippingCost;

  useEffect(() => {
    trackPageView('/checkout', 'Checkout — Brainstore');
    if (cart.length === 0) router.replace('/');
  }, []);

  function handleShippingNext() {
    trackAddShippingInfo(cart, shipping.tier === 'express' ? 'Express (2-day)' : 'Standard (5-7 days)');
    setStep(1);
  }

  function handlePaymentNext() {
    trackAddPaymentInfo(cart, payment.type === 'card' ? 'Credit Card' : 'PayPal');
    setStep(2);
  }

  function handlePlaceOrder() {
    trackPurchase(cart, orderId, shippingCost, 0);
    clearCart();
    router.push(`/confirmation?orderId=${orderId}&total=${total.toFixed(2)}`);
  }

  if (cart.length === 0) return null;

  return (
    <main className={styles.main}>
      <div className={`container ${styles.layout}`}>
        {/* Left: Steps */}
        <div className={styles.form}>
          {/* Progress */}
          <div className={styles.progress}>
            {STEPS.map((s, i) => (
              <div key={s} className={`${styles.step} ${i <= step ? styles.activeStep : ''} ${i < step ? styles.doneStep : ''}`}>
                <span className={styles.stepNum}>{i < step ? '✓' : i + 1}</span>
                <span className={styles.stepLabel}>{s}</span>
                {i < STEPS.length - 1 && <span className={styles.stepLine} />}
              </div>
            ))}
          </div>

          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className={`${styles.stepContent} fade-up`}>
              <h2 className={styles.sectionTitle}>Shipping Information</h2>
              <div className={styles.grid2}>
                <label className={styles.field}>
                  <span>Full Name</span>
                  <input value={shipping.name} onChange={e => setShipping({...shipping, name: e.target.value})} placeholder="Jane Smith" />
                </label>
                <label className={styles.field}>
                  <span>Email</span>
                  <input type="email" value={shipping.email} onChange={e => setShipping({...shipping, email: e.target.value})} placeholder="jane@example.com" />
                </label>
              </div>
              <label className={styles.field}>
                <span>Address</span>
                <input value={shipping.address} onChange={e => setShipping({...shipping, address: e.target.value})} placeholder="123 Analytics Ave" />
              </label>
              <div className={styles.grid3}>
                <label className={styles.field}>
                  <span>City</span>
                  <input value={shipping.city} onChange={e => setShipping({...shipping, city: e.target.value})} placeholder="New York" />
                </label>
                <label className={styles.field}>
                  <span>ZIP</span>
                  <input value={shipping.zip} onChange={e => setShipping({...shipping, zip: e.target.value})} placeholder="10001" />
                </label>
                <label className={styles.field}>
                  <span>Country</span>
                  <select value={shipping.country} onChange={e => setShipping({...shipping, country: e.target.value})}>
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                    <option value="SG">Singapore</option>
                  </select>
                </label>
              </div>
              <div className={styles.shippingOptions}>
                <label className={`${styles.option} ${shipping.tier === 'standard' ? styles.selected : ''}`}>
                  <input type="radio" value="standard" checked={shipping.tier === 'standard'} onChange={() => setShipping({...shipping, tier: 'standard'})} />
                  <div>
                    <strong>Standard</strong>
                    <span>5–7 business days · {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                </label>
                <label className={`${styles.option} ${shipping.tier === 'express' ? styles.selected : ''}`}>
                  <input type="radio" value="express" checked={shipping.tier === 'express'} onChange={() => setShipping({...shipping, tier: 'express'})} />
                  <div>
                    <strong>Express</strong>
                    <span>2 business days · $19.99</span>
                  </div>
                </label>
              </div>
              <button className={`btn btn-primary ${styles.nextBtn}`} onClick={handleShippingNext}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className={`${styles.stepContent} fade-up`}>
              <h2 className={styles.sectionTitle}>Payment Method</h2>
              <div className={styles.paymentTabs}>
                {['card', 'paypal'].map(t => (
                  <button
                    key={t}
                    className={`${styles.payTab} ${payment.type === t ? styles.payTabActive : ''}`}
                    onClick={() => setPayment({...payment, type: t})}
                  >
                    {t === 'card' ? '💳 Credit Card' : '🔵 PayPal'}
                  </button>
                ))}
              </div>
              {payment.type === 'card' && (
                <>
                  <label className={styles.field}>
                    <span>Card Number</span>
                    <input value={payment.number} onChange={e => setPayment({...payment, number: e.target.value})} placeholder="4242 4242 4242 4242" maxLength={19} />
                  </label>
                  <div className={styles.grid2}>
                    <label className={styles.field}>
                      <span>Expiry</span>
                      <input value={payment.expiry} onChange={e => setPayment({...payment, expiry: e.target.value})} placeholder="MM/YY" maxLength={5} />
                    </label>
                    <label className={styles.field}>
                      <span>CVV</span>
                      <input value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value})} placeholder="123" maxLength={4} type="password" />
                    </label>
                  </div>
                  <p className={styles.secure}>🔒 Secured with 256-bit SSL encryption</p>
                </>
              )}
              {payment.type === 'paypal' && (
                <div className={styles.paypalNote}>You'll be redirected to PayPal to complete your payment securely.</div>
              )}
              <div className={styles.btnRow}>
                <button className={`btn btn-ghost`} onClick={() => setStep(0)}>← Back</button>
                <button className={`btn btn-primary ${styles.nextBtn}`} onClick={handlePaymentNext}>Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className={`${styles.stepContent} fade-up`}>
              <h2 className={styles.sectionTitle}>Review Your Order</h2>
              <div className={styles.reviewSection}>
                <h4>Shipping to</h4>
                <p>{shipping.name} · {shipping.address}, {shipping.city}, {shipping.zip}</p>
                <p>{shipping.tier === 'express' ? 'Express (2-day)' : 'Standard (5–7 days)'}</p>
              </div>
              <div className={styles.reviewSection}>
                <h4>Payment</h4>
                <p>{payment.type === 'card' ? `Card ending in ${payment.number.slice(-4) || 'XXXX'}` : 'PayPal'}</p>
              </div>
              <div className={styles.reviewItems}>
                {cart.map(item => (
                  <div key={item.id} className={styles.reviewItem}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p className={styles.reviewItemName}>{item.name}</p>
                      <p className={styles.reviewItemQty}>Qty: {item.quantity}</p>
                    </div>
                    <span className={styles.reviewItemTotal}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className={styles.btnRow}>
                <button className={`btn btn-ghost`} onClick={() => setStep(1)}>← Back</button>
                <button className={`btn btn-primary ${styles.nextBtn}`} onClick={handlePlaceOrder}>
                  Place Order · ${total.toFixed(2)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: mini summary */}
        <div className={styles.miniSummary}>
          <h3 className={styles.summaryTitle}>Order Summary</h3>
          <div className={styles.miniItems}>
            {cart.map(item => (
              <div key={item.id} className={styles.miniRow}>
                <img src={item.image} alt={item.name} className={styles.miniThumb} />
                <span className={styles.miniName}>{item.name} ×{item.quantity}</span>
                <span className={styles.miniPrice}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className={styles.miniTotals}>
            <div className={styles.miniTRow}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className={styles.miniTRow}><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span></div>
            <div className={`${styles.miniTRow} ${styles.miniTotal}`}><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </main>
  );
}
