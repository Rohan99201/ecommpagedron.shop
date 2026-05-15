// lib/CartContext.js
import { createContext, useContext, useReducer } from 'react';
import { trackAddToCart, trackRemoveFromCart } from './dataLayer';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.product.id);
      if (existing) {
        return state.map(i =>
          i.id === action.product.id ? { ...i, quantity: i.quantity + action.qty } : i
        );
      }
      return [...state, { ...action.product, quantity: action.qty }];
    }
    case 'REMOVE': {
      return state.filter(i => i.id !== action.id);
    }
    case 'UPDATE_QTY': {
      return state.map(i =>
        i.id === action.id ? { ...i, quantity: Math.max(1, action.qty) } : i
      );
    }
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  function addToCart(product, qty = 1) {
    dispatch({ type: 'ADD', product, qty });
    trackAddToCart(product, qty);
  }

  function removeFromCart(product) {
    const item = cart.find(i => i.id === product.id);
    if (item) trackRemoveFromCart(product, item.quantity);
    dispatch({ type: 'REMOVE', id: product.id });
  }

  function updateQty(id, qty) {
    dispatch({ type: 'UPDATE_QTY', id, qty });
  }

  function clearCart() {
    dispatch({ type: 'CLEAR' });
  }

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
