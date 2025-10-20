// src/components/Products.jsx
import React, { useState } from "react";
import { products } from "../data/products";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";

const Products = () => {
  const [filter, setFilter] = useState("all");
  const filteredProducts =
    filter === "all"
      ? products.filter((p) => p.category !== "testimonial")
      : products.filter((p) => p.category === filter);

  return (
    <div className="w-full px-6 md:px-16 py-16 bg-gray-50">
      <h1 className="text-4xl font-bold mb-10 text-center">Nos Produits</h1>

      {/* FILTRES */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {["all", "ballons", "maillots", "chaussures", "decor"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full font-semibold ${
              filter === cat
                ? "bg-red-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-red-400 hover:text-white transition-all"
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* PRODUITS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
          >
            <img
              src={p.url}
              alt={p.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold mb-2">{p.name}</h3>
              {p.price > 0 && <p className="text-gray-500 mb-3">${p.price}</p>}
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(p.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400" />
                ))}
              </div>
              {p.price > 0 && (
                <button className="flex items-center justify-center gap-2 bg-black hover:bg-red-600 text-white py-2 px-4 rounded-full transition-all mx-auto">
                  <ShoppingBag className="w-4 h-4" /> Acheter
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Products;
