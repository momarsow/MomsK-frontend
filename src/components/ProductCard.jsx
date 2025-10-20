// src/components/ProductCard.jsx
import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:scale-105">
      {/* Badge Nouveau */}
      {product.isNew && (
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
          Nouveau
        </span>
      )}

      {/* Image du produit */}
      <div className="w-full h-64 overflow-hidden">
        <img
          src={product.url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Infos produit */}
      <div className="p-4 flex flex-col justify-between h-40">
        <div>
          <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
          <p className="text-gray-700 font-bold mb-2">{product.price} €</p>

          {/* Étoiles de notation */}
          <div className="flex items-center mb-3">
            {Array(5)
              .fill(0)
              .map((_, idx) => (
                <svg
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < product.rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.16c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L3.644 9.384c-.783-.57-.38-1.81.588-1.81h4.16a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
              ))}
          </div>
        </div>

        {/* Boutons flottants */}
        <div className="flex space-x-2">
          <button className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 hover:shadow-md transition-all duration-300">
            Ajouter au panier
          </button>
          <button className="flex-1 py-2 border border-gray-300 text-gray-800 font-semibold rounded-lg shadow hover:bg-gray-100 transition-all duration-300">
            Voir détails
          </button>
        </div>
      </div>
    </div>
  );
}
