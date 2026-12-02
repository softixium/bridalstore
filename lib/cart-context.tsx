"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = { slug: string; quantity: number };

type CartContextValue = {
  cart: CartLine[];
  ready: boolean;
  itemCount: number;
  addItem: (slug: string) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = "tbp-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed.filter((line): line is CartLine =>
            typeof line?.slug === "string" && Number.isInteger(line?.quantity) && line.quantity > 0
          ));
        }
      }
    } catch {
      window.localStorage.removeItem(CART_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  const value = useMemo<CartContextValue>(() => ({
    cart,
    ready,
    itemCount: cart.reduce((sum, line) => sum + line.quantity, 0),
    addItem: (slug) => setCart((current) => {
      const existing = current.find((line) => line.slug === slug);
      return existing
        ? current.map((line) => line.slug === slug ? { ...line, quantity: Math.min(5, line.quantity + 1) } : line)
        : [...current, { slug, quantity: 1 }];
    }),
    removeItem: (slug) => setCart((current) => current.filter((line) => line.slug !== slug)),
    setQuantity: (slug, quantity) => setCart((current) => quantity < 1
      ? current.filter((line) => line.slug !== slug)
      : current.map((line) => line.slug === slug ? { ...line, quantity: Math.min(5, quantity) } : line)),
    clearCart: () => setCart([]),
  }), [cart, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
