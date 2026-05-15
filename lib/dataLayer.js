// lib/dataLayer.js
// ─────────────────────────────────────────────────────────────────────────────
// Centralised dataLayer push helper + full GA4 ecommerce event library
// Works with both web GTM (client-side) and sGTM (server-side gateway)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Push any object to window.dataLayer.
 * Safe to call on SSR – guards against window being undefined.
 */
export function pushToDataLayer(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
  if (process.env.NODE_ENV === 'development') {
    console.group(`[DataLayer] ${payload.event || 'push'}`);
    console.log(JSON.stringify(payload, null, 2));
    console.groupEnd();
  }
}

// ─── Helper: build a GA4-compatible item object ────────────────────────────
function buildItem(product, quantity = 1, index = 0) {
  return {
    item_id: String(product.id),
    item_name: product.name,
    item_category: product.category,
    item_brand: product.brand || 'Brainstore',
    price: product.price,
    quantity,
    index,
  };
}

// ─── Page View ──────────────────────────────────────────────────────────────
export function trackPageView(pagePath, pageTitle) {
  pushToDataLayer({
    event: 'page_view',
    page_path: pagePath,
    page_title: pageTitle,
  });
}

// ─── View Item List (product listing) ───────────────────────────────────────
export function trackViewItemList(products, listName = 'Product List') {
  pushToDataLayer({
    event: 'view_item_list',
    ecommerce: {
      item_list_name: listName,
      items: products.map((p, i) => buildItem(p, 1, i)),
    },
  });
}

// ─── Select Item (click on a product card) ──────────────────────────────────
export function trackSelectItem(product, index = 0, listName = 'Product List') {
  pushToDataLayer({ ecommerce: null }); // clear previous
  pushToDataLayer({
    event: 'select_item',
    ecommerce: {
      item_list_name: listName,
      items: [buildItem(product, 1, index)],
    },
  });
}

// ─── View Item (PDP) ────────────────────────────────────────────────────────
export function trackViewItem(product) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'view_item',
    ecommerce: {
      currency: 'USD',
      value: product.price,
      items: [buildItem(product)],
    },
  });
}

// ─── Add to Cart ─────────────────────────────────────────────────────────────
export function trackAddToCart(product, quantity = 1) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'add_to_cart',
    ecommerce: {
      currency: 'USD',
      value: product.price * quantity,
      items: [buildItem(product, quantity)],
    },
  });
}

// ─── Remove from Cart ────────────────────────────────────────────────────────
export function trackRemoveFromCart(product, quantity = 1) {
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'remove_from_cart',
    ecommerce: {
      currency: 'USD',
      value: product.price * quantity,
      items: [buildItem(product, quantity)],
    },
  });
}

// ─── View Cart ───────────────────────────────────────────────────────────────
export function trackViewCart(cartItems) {
  const value = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'view_cart',
    ecommerce: {
      currency: 'USD',
      value,
      items: cartItems.map((i, idx) => buildItem(i, i.quantity, idx)),
    },
  });
}

// ─── Begin Checkout ──────────────────────────────────────────────────────────
export function trackBeginCheckout(cartItems, coupon = '') {
  const value = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'begin_checkout',
    ecommerce: {
      currency: 'USD',
      value,
      coupon,
      items: cartItems.map((i, idx) => buildItem(i, i.quantity, idx)),
    },
  });
}

// ─── Add Shipping Info ───────────────────────────────────────────────────────
export function trackAddShippingInfo(cartItems, shippingTier) {
  const value = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'add_shipping_info',
    ecommerce: {
      currency: 'USD',
      value,
      shipping_tier: shippingTier,
      items: cartItems.map((i, idx) => buildItem(i, i.quantity, idx)),
    },
  });
}

// ─── Add Payment Info ────────────────────────────────────────────────────────
export function trackAddPaymentInfo(cartItems, paymentType) {
  const value = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'add_payment_info',
    ecommerce: {
      currency: 'USD',
      value,
      payment_type: paymentType,
      items: cartItems.map((i, idx) => buildItem(i, i.quantity, idx)),
    },
  });
}

// ─── Purchase ────────────────────────────────────────────────────────────────
export function trackPurchase(cartItems, orderId, shipping = 9.99, tax = 0) {
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const total = subtotal + shipping + tax;
  pushToDataLayer({ ecommerce: null });
  pushToDataLayer({
    event: 'purchase',
    ecommerce: {
      transaction_id: orderId,
      currency: 'USD',
      value: total,
      shipping,
      tax,
      items: cartItems.map((i, idx) => buildItem(i, i.quantity, idx)),
    },
  });
}

// ─── Search ──────────────────────────────────────────────────────────────────
export function trackSearch(searchTerm) {
  pushToDataLayer({
    event: 'search',
    search_term: searchTerm,
  });
}
