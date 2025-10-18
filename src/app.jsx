// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductsPage from "./components/ProductsPage";

// Page d'accueil simple
function HomePage() {
  return (
    <div className="text-center py-16 bg-gray-50">
      <div className="bg-blue-600 text-white rounded-xl p-12 md:p-24 mb-12 mx-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bienvenue chez Moms'k
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Découvrez nos chaussures, maillots et ballons de qualité pour tous les
          passionnés de sport.
        </p>
      </div>
    </div>
  );
}

// Page panier
function CartPage() {
  return (
    <div className="text-center py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Votre Panier</h2>
      <p className="text-gray-600">Votre panier est vide pour le moment.</p>
    </div>
  );
}

// Page contact
function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        Contactez-nous
      </h2>
      <p className="text-gray-600 mb-6 text-center">
        Vous pouvez nous envoyer un message à contact@moms-k.com ou nous appeler
        au +221 77 123 45 67.
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Votre nom"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <input
          type="email"
          placeholder="Votre email"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <textarea
          placeholder="Votre message"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600"
        ></textarea>
        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 hover:shadow-md transition-all duration-300"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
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

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
