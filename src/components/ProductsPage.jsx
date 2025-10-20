// src/components/ProductsPage.jsx
import React, { useState } from "react";
import { products } from "../data/products";
import { motion } from "framer-motion";
import { Star, ShoppingBag } from "lucide-react";
import { useCart } from "../contexts/CartContext";

// Catégories filtrables
const categories = ["Tous", "Chaussures", "Maillots", "Ballons"];

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const cart = useCart(); // Récupère le contexte complet
  if (!cart) return null; // Sécurité si le provider n'est pas là
  const { addToCart } = cart;

  // Filtrer les produits selon la catégorie sélectionnée
  const filteredProducts =
    selectedCategory === "Tous"
      ? products.filter((p) =>
          ["chaussures", "maillots", "ballons"].includes(p.category)
        )
      : products.filter(
          (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Titre */}
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Nos Produits
      </h1>

      {/* Filtre catégories */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all
              ${
                selectedCategory === cat
                  ? "bg-red-500 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-red-500 hover:text-white"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille des produits */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all"
          >
            <img
              src={product.url}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-500 mb-3">${product.price}</p>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(product.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              <button
                onClick={() => addToCart(product)}
                className="flex items-center justify-center gap-2 bg-black hover:bg-red-600 text-white py-2 px-4 rounded-full transition-all mx-auto"
              >
                <ShoppingBag className="w-4 h-4" /> Ajouter au panier
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ProductsPage;
