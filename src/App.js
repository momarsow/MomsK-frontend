// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Contexte du panier
import { CartProvider } from "./contexts/CartContext";

// Composants globaux
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages principales
import HomePage from "./components/HomePage";
import ProductsPage from "./components/ProductsPage";
import CartPage from "./components/CartPage";
import ContactPage from "./components/ContactPage";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
          {/* En-tête global */}
          <Header />

          {/* Contenu principal */}
          <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>

          {/* Pied de page */}
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
