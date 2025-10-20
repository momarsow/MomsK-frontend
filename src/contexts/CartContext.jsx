// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

// Création du contexte
const CartContext = createContext();

// Hook personnalisé pour utiliser le contexte plus facilement
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Provider du panier
export const CartProvider = ({ children }) => {
  // État du panier
  const [cartItems, setCartItems] = useState([]);

  // Charger le panier depuis le localStorage au montage
  useEffect(() => {
    const storedCart = localStorage.getItem("momsCart");
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (error) {
        console.error("Erreur lors du parsing du panier:", error);
        setCartItems([]);
      }
    }
  }, []);

  // Sauvegarder le panier dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem("momsCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Ajouter un produit au panier
  const addToCart = (product) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // Augmenter la quantité d'un produit
  const increaseQty = (id) =>
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  // Diminuer la quantité d'un produit
  const decreaseQty = (id) =>
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );

  // Supprimer un produit du panier
  const removeFromCart = (id) =>
    setCartItems(cartItems.filter((item) => item.id !== id));

  // Calcul du total
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
