// pages/cart.js
import { useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '../lib/CartContext';
import { trackViewCart, trackPageView, trackBeginCheckout } from '../lib/dataLayer';
import { useRouter } from 'next/router';
import styles from './cart.module.css';

export default function CartPage() {
  const { cart, removeFromCart, updateQty, subtotal, totalItems } = useCart();
  const router = useRouter();

  useEffect(() => {
    trackPageView('/cart', 'Cart — Brainstore');
    if (cart.length > 0) trackViewCart(cart);
  }, []);

  const shipping = subtotal >= 200 ? 0 : 9.99;
  const total = subtotal + shipping;

  function handleCheckout() {
    trackBeginCheckout(cart);
    router.push('/checkout');
  }

  if (cart.length === 0) {
    return (
      <main className={styles.main}>
        <div className={`container ${styles.empty}`}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--border)" strokeWidth="1">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          <h2 className={styles.emptyTitle}>Your cart is empty</h2>
          <p className={styles.emptyText}>Add some products to get started.</p>
          <Link href="/" className="btn btn-primary">Shop Now</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <div className={`container ${styles.layout}`}>
        {/* Left: items */}
        <div className={styles.items}>
          <div className={styles.heading}>
            <h1 className={styles.title}>Your Cart</h1>
            <span className={styles.countTag}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
          </div>
          <div className={styles.list}>
            {cart.map(item => (
              <div key={item.id} className={styles.row}>
                <img src={item.image} alt={item.name} className={styles.thumb} />
                <div className={styles.info}>
                  <p className={styles.itemCat}>{item.category}</p>
                  <p className={styles.itemName}>{item.name}</p>
                  <p className={styles.itemPrice}>${item.price} each</p>
                </div>
                <div className={styles.qtyWrap}>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                  <span className={styles.qty}>{item.quantity}</span>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className={styles.lineTotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button className={styles.remove} onClick={() => removeFromCart(item)} aria-label="Remove">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14H6L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4h6v2"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: summary */}
        <div className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>
          <div className={styles.summaryRows}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className={styles.free}>Free</span> : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <p className={styles.shippingNote}>
                Add ${(200 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button className={`btn btn-primary ${styles.checkoutBtn}`} onClick={handleCheckout}>
            Proceed to Checkout
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
          <Link href="/" className={`btn btn-ghost ${styles.continueBtn}`}>← Continue Shopping</Link>
        </div>
      </div>
    </main>
  );
}
