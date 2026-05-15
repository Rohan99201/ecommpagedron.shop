// components/ProductCard.js
import { useState } from 'react';
import { useCart } from '../lib/CartContext';
import { trackSelectItem } from '../lib/dataLayer';
import styles from './ProductCard.module.css';

const BADGE_COLORS = {
  Bestseller: { bg: '#c8a96e', color: '#0a0a0a' },
  New: { bg: '#4a9eff', color: '#0a0a0a' },
  Sale: { bg: '#e05c5c', color: '#fff' },
};

export default function ProductCard({ product, index, onQuickView }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleClick() {
    trackSelectItem(product, index);
    onQuickView(product);
  }

  const badgeStyle = product.badge ? BADGE_COLORS[product.badge] : null;

  return (
    <article className={styles.card} onClick={handleClick}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
        {product.badge && (
          <span
            className={`tag ${styles.badge}`}
            style={badgeStyle ? { background: badgeStyle.bg, color: badgeStyle.color } : {}}
          >
            {product.badge}
          </span>
        )}
        <div className={styles.overlay}>
          <button className={`btn btn-primary ${styles.quickBtn}`} onClick={handleClick}>
            Quick View
          </button>
        </div>
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
          <span className={styles.reviews}>({product.reviews})</span>
        </div>
        <div className={styles.footer}>
          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price}</span>
            {product.originalPrice && (
              <span className={styles.original}>${product.originalPrice}</span>
            )}
          </div>
          <button
            className={`btn btn-primary ${styles.addBtn} ${added ? styles.added : ''}`}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Added
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
