"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trash2, CreditCard, ShoppingBag, MapPin } from "lucide-react";
import { useCart } from "../contexts/CartContext"; // <-- Import du contexte

const CartPage = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, total } =
    useCart();

  const [paymentData, setPaymentData] = useState({
    name: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    address: "",
  });

  const handleInputChange = (e) =>
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });

  const handlePayment = (e) => {
    e.preventDefault();
    alert("✅ Paiement confirmé avec succès !");
  };

  return (
    <div className="min-h-screen bg-blue-950 text-white flex flex-col items-center py-16">
      {/* Titre principal */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-8 text-center"
      >
        <span className="text-red-500">Moms’k</span> Panier & Paiement
      </motion.h1>

      {/* Conteneur principal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="bg-blue-900/40 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-[90%] max-w-6xl"
      >
        {cartItems.length === 0 ? (
          <p className="text-center text-gray-300 text-lg">
            Votre panier est vide 🛒
          </p>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Liste des articles */}
            <div className="flex-1 space-y-6">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between bg-blue-800/60 p-4 rounded-xl shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.url} // ✅ Correction ici
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h2 className="text-lg font-semibold">{item.name}</h2>
                      <p className="text-gray-300">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="bg-gray-700 text-white px-2 rounded-lg"
                        >
                          -
                        </button>
                        <span className="text-white">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="bg-gray-700 text-white px-2 rounded-lg"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-600 transition"
                  >
                    <Trash2 size={22} />
                  </button>
                </motion.div>
              ))}

              {/* Formulaire de paiement */}
              <div className="mt-8 bg-blue-800/60 p-6 rounded-xl shadow-md">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <CreditCard size={22} className="text-red-500" /> Informations
                  de paiement
                </h3>

                <form onSubmit={handlePayment} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-300 mb-1">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={paymentData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Ex: Momar Sow"
                      className="w-full bg-blue-900/60 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">
                        Numéro de carte
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={paymentData.cardNumber}
                        onChange={handleInputChange}
                        required
                        placeholder="**** **** **** 1234"
                        className="w-full bg-blue-900/60 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">
                        Date d’expiration
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        value={paymentData.expiry}
                        onChange={handleInputChange}
                        required
                        placeholder="MM/AA"
                        className="w-full bg-blue-900/60 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-300 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        name="cvv"
                        value={paymentData.cvv}
                        onChange={handleInputChange}
                        required
                        placeholder="***"
                        className="w-full bg-blue-900/60 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-300 mb-1 flex items-center gap-1">
                        <MapPin size={16} /> Adresse de livraison
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={paymentData.address}
                        onChange={handleInputChange}
                        required
                        placeholder="Rue, Ville, Code postal"
                        className="w-full bg-blue-900/60 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 mt-4"
                  >
                    <CreditCard size={20} />
                    Confirmer le paiement
                  </button>
                </form>
              </div>
            </div>

            {/* Résumé de commande */}
            <div className="lg:w-1/3 bg-blue-800/60 p-6 rounded-xl shadow-lg h-fit">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <ShoppingBag size={22} className="text-red-500" /> Résumé
              </h3>

              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span>$5.00</span>
                </div>
                <div className="border-t border-gray-600 pt-3 flex justify-between font-semibold text-white">
                  <span>Total</span>
                  <span>${(total + 5).toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center mt-3">
                Paiement sécurisé via{" "}
                <span className="text-red-400">Moms’k Pay</span>
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default CartPage;
