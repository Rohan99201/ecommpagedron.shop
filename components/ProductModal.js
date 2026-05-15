// components/ProductModal.js
import { useState, useEffect } from 'react';
import { useCart } from '../lib/CartContext';
import { trackViewItem } from '../lib/dataLayer';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      trackViewItem(product);
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  if (!product) return null;

  function handleAdd() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <div className={styles.image}>
          <img src={product.image} alt={product.name} />
          {discount && <span className={`tag ${styles.discount}`}>−{discount}%</span>}
        </div>
        <div className={styles.content}>
          <p className={styles.category}>{product.category}</p>
          <h2 className={styles.name}>{product.name}</h2>
          <div className={styles.rating}>
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span className={styles.reviews}> {product.rating} ({product.reviews} reviews)</span>
          </div>
          <p className={styles.desc}>{product.description}</p>
          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price}</span>
            {product.originalPrice && (
              <span className={styles.original}>${product.originalPrice}</span>
            )}
          </div>
          <div className={styles.actions}>
            <div className={styles.qtyControl}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button
              className={`btn btn-primary ${styles.addBtn} ${added ? styles.added : ''}`}
              onClick={handleAdd}
            >
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>
          <div className={styles.meta}>
            <span>🔒 Secure checkout</span>
            <span>🚚 Free shipping over $200</span>
            <span>↩ 30-day returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
