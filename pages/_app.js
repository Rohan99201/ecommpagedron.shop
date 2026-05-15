// pages/_app.js
// GTM snippets are injected in pages/_document.js (head + body).
// This file handles app-level providers and shared UI only.
import { CartProvider } from '../lib/CartContext';
import Navbar from '../components/Navbar';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <Navbar />
      <Component {...pageProps} />
    </CartProvider>
  );
}
