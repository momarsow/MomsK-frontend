// src/pages/Home.jsx
import React from "react";
import { banners } from "../data/banners";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Bannière principale */}
      <div className="relative w-full h-96 mb-10">
        <img
          src={banners.find((b) => b.type === "banner")?.url}
          alt="Bannière Home"
          className="w-full h-full object-cover rounded-b-3xl shadow-lg"
        />
        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
          <h1 className="text-white text-4xl sm:text-5xl font-bold">
            Bienvenue sur Moms'k
          </h1>
        </div>
      </div>

      {/* Icônes services */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
        {banners
          .filter((b) => b.type === "icon")
          .map((icon) => (
            <div
              key={icon.id}
              className="flex flex-col items-center p-4 bg-white rounded-xl shadow hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={icon.url}
                alt={icon.name}
                className="w-20 h-20 object-contain mb-2"
              />
              <p className="text-gray-700 font-semibold text-center">
                {icon.name}
              </p>
            </div>
          ))}
      </div>

      {/* Section bienvenue */}
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2 className="text-3xl font-bold mb-4">
          Découvrez nos produits phares
        </h2>
        <p className="text-gray-600">
          Des chaussures, maillots et ballons sélectionnés pour vous avec soin.
        </p>
      </div>
    </div>
  );
}

export default Home;
