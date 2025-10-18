// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";

// Page d'accueil directement dans App.js
function Home() {
  return (
    <div className="text-center py-16">
      <div className="bg-blue-600 text-white rounded-xl p-12 md:p-24 mb-12">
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

// Page Produits
function Products() {
  const [products] = useState([
    {
      id: 1,
      name: "Chaussure Nike",
      price: 120,
      url: "https://via.placeholder.com/300x300.png?text=Chaussure+Nike",
    },
    {
      id: 2,
      name: "Maillot PSG",
      price: 85,
      url: "https://via.placeholder.com/300x300.png?text=Maillot+PSG",
    },
    {
      id: 3,
      name: "Ballon Adidas",
      price: 60,
      url: "https://via.placeholder.com/300x300.png?text=Ballon+Adidas",
    },
    {
      id: 4,
      name: "Chaussure Puma",
      price: 110,
      url: "https://via.placeholder.com/300x300.png?text=Chaussure+Puma",
    },
  ]);

  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Nos Produits
      </h2>
      <ProductList products={products} />
    </div>
  );
}

// Page Panier
function Cart() {
  return (
    <div className="text-center py-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Votre Panier</h2>
      <p className="text-gray-600">Votre panier est vide pour le moment.</p>
    </div>
  );
}

// Page Contact
function Contact() {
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

// App principal
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow bg-gray-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
