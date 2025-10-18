import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found)
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (productId) =>
    setCartItems((prev) => prev.filter((p) => p.id !== productId));
  const updateQty = (productId, qty) => {
    if (qty <= 0) removeFromCart(productId);
    else
      setCartItems((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, qty } : p))
      );
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQty, total }}
    >
      {children}
    </CartContext.Provider>
  );
}
