// pages/index.js
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { products } from '../lib/products';
import { trackViewItemList, trackPageView } from '../lib/dataLayer';
import styles from './index.module.css';

const CATEGORIES = ['All', ...new Set(products.map(p => p.category))];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    trackPageView('/', 'Shop — Brainstore');
    trackViewItemList(products, 'Homepage Product Grid');
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.heroEye}>New Season — 2026</p>
          <h1 className={styles.heroTitle}>
            Tools for the<br />
            <em>analytical</em> mind.
          </h1>
          <p className={styles.heroSub}>
            Precision-designed objects for people who obsess over the details.
          </p>
          <a href="#products" className={`btn btn-primary ${styles.heroCta}`}>Explore Collection</a>
        </div>
        <div className={styles.heroDeco} aria-hidden>
          <div className={styles.decoRing} />
          <div className={styles.decoRing2} />
        </div>
      </section>

      {/* Filter bar */}
      <section id="products" className={styles.filtersSection}>
        <div className={`container ${styles.filtersInner}`}>
          <div className={styles.filters}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className={styles.count}>{filtered.length} products</p>
        </div>
      </section>

      {/* Product Grid */}
      <section className={styles.grid}>
        <div className={`container ${styles.gridInner}`}>
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onQuickView={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </main>
  );
}
