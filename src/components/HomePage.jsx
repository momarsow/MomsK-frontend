// src/components/HomePage.jsx
import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { products } from "../data/products";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

// Sélection des produits à vendre
const shopProducts = products.filter((p) =>
  ["ballons", "maillots", "chaussures"].includes(p.category)
);

// Sélection des décorations pour le design visuel uniquement
const decorations = products.filter((p) => p.category === "decor");

// Témoignages clients
const testimonials = products.filter((p) => p.category === "testimonial");

const HomePage = () => {
  const navigate = useNavigate();
  const cart = useCart(); // Utilisation du contexte
  if (!cart) return null; // Sécurité
  const { addToCart } = cart;

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-full bg-gray-50 text-gray-900">
      {/* ---------------- HERO BLEU AVEC LOGO ---------------- */}
      <section className="relative bg-blue-600 text-white py-24 px-6 md:px-16 rounded-b-3xl overflow-hidden">
        <div className="max-w-4xl mx-auto text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Bienvenue chez <span className="text-red-500">Moms’k</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg md:text-xl mb-6"
          >
            Découvrez nos collections premium de chaussures, maillots et ballons
            pour tous les passionnés de sport.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/products")} // redirection vers la page produits
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition-all text-white px-6 py-3 rounded-full font-semibold mx-auto md:mx-0"
          >
            <ShoppingBag className="w-5 h-5" /> Explorer maintenant
          </motion.button>
        </div>

        {/* Décorations en arrière-plan */}
        {decorations.map((d) => (
          <img
            key={d.id}
            src={d.url}
            alt={d.name}
            className="absolute opacity-10 w-64 h-64 object-cover rounded-2xl -z-10"
            style={{
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
              transform: "rotate(-15deg)",
            }}
          />
        ))}
      </section>

      {/* ---------------- PRODUITS CARROUSEL ---------------- */}
      <section className="py-20 px-6 md:px-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">Nos produits</h2>
        <Slider {...settings}>
          {shopProducts.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl mx-2"
            >
              <img
                src={product.url}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-500 mb-3">${product.price}</p>
                <div className="flex justify-center gap-1 mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
                <button
                  onClick={() => addToCart(product)} // ajoute au panier
                  className="flex items-center justify-center gap-2 bg-black hover:bg-red-600 text-white py-2 px-4 rounded-full transition-all mx-auto"
                >
                  <ShoppingBag className="w-4 h-4" /> Acheter
                </button>
              </div>
            </motion.div>
          ))}
        </Slider>
      </section>

      {/* ---------------- TÉMOIGNAGES CLIENTS ---------------- */}
      <section className="py-20 px-6 md:px-16 bg-gradient-to-r from-gray-900 via-black to-gray-800 text-white text-center">
        <h2 className="text-3xl font-bold mb-12">Ce que disent nos clients</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 rounded-2xl p-8 shadow-lg"
            >
              <img
                src={t.url}
                alt={t.name}
                className="w-20 h-20 mx-auto rounded-full object-cover mb-4"
              />
              <p className="text-gray-300 mb-4 italic">
                “Excellente qualité et service impeccable !”
              </p>
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <h4 className="font-semibold">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
