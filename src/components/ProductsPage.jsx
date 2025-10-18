import React, { useState } from "react";
import ProductList from "./ProductList";
import { products } from "../data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "chaussures", "maillots", "ballons"];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Nos Produits
      </h2>

      {/* Filtre par catégorie */}
      <div className="flex justify-center mb-8 space-x-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            } transition-all duration-300`}
          >
            {cat === "all"
              ? "Tous"
              : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Liste produits */}
      <ProductList products={filteredProducts} />
    </div>
  );
}
