"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "noida_society_cart";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const normalizeCartItem = (item) => ({
    ...item,
    quantity: typeof item.quantity === "number" && item.quantity > 0 ? item.quantity : 1,
  });

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCart(Array.isArray(parsed) ? parsed.map(normalizeCartItem) : []);
      } catch (error) {
        setCart([]);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart]);

  const addItem = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...normalizeCartItem(item), quantity: normalizeCartItem(item).quantity + 1 }
            : item
        );
      }
      return [...prev, normalizeCartItem({ ...product, quantity: 1 })];
    });
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...normalizeCartItem(item), quantity } : normalizeCartItem(item)
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + normalizeCartItem(item).quantity, 0),
    [cart]
  );

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * normalizeCartItem(item).quantity, 0),
    [cart]
  );

  const value = {
    cart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    count,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
