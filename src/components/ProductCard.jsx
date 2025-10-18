// src/components/ProductCard.jsx
import React from "react";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:scale-105">
      <div className="w-full h-64 overflow-hidden">
        <img
          src={product.url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
        />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
        <p className="text-gray-700 font-bold mb-3">{product.price} €</p>

        <button className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 hover:shadow-md transition-all duration-300">
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
