"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Merci ${formData.name}, votre message a été envoyé !`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative">
      {/* HEADER */}
      <header className="py-10 px-6 md:px-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-2"
        >
          Contactez <span className="text-red-500">Moms’k</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-gray-300 text-lg md:text-xl"
        >
          Nous sommes là pour répondre à toutes vos questions
        </motion.p>
      </header>

      {/* CONTACT INFO */}
      <section className="px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <Mail className="w-8 h-8 text-red-500" />,
            title: "Email",
            info: "contact@moms-k.com",
          },
          {
            icon: <Phone className="w-8 h-8 text-red-500" />,
            title: "Téléphone",
            info: "+221 77 123 4567",
          },
          {
            icon: <MapPin className="w-8 h-8 text-red-500" />,
            title: "Adresse",
            info: "Dakar, Sénégal",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="bg-gray-800 hover:bg-gray-700 p-8 rounded-3xl shadow-xl flex flex-col items-center text-center transition-all"
          >
            {item.icon}
            <h3 className="text-xl md:text-2xl font-bold mt-4 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-300">{item.info}</p>
          </motion.div>
        ))}
      </section>

      {/* FORMULAIRE */}
      <section className="px-6 md:px-16 py-12 relative">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-10"
        >
          Envoyez-nous un message
        </motion.h2>

        {/* LOGO FLOTTANT */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-red-500 text-white font-bold text-2xl md:text-3xl px-6 py-4 rounded-full shadow-2xl">
            Moms’k
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto bg-gray-900 p-10 rounded-3xl shadow-2xl flex flex-col gap-6 relative z-0"
        >
          <input
            type="text"
            name="name"
            placeholder="Votre nom"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-gray-800 px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-white placeholder-gray-400 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Votre email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-gray-800 px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-white placeholder-gray-400 transition"
          />
          <textarea
            name="message"
            placeholder="Votre message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="bg-gray-800 px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 text-white placeholder-gray-400 transition resize-none"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-red-500 hover:bg-red-600 text-white py-4 px-8 rounded-full font-bold flex items-center justify-center gap-3 mx-auto transition-all"
            type="submit"
          >
            Envoyer <Send className="w-5 h-5" />
          </motion.button>
        </motion.form>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Moms’k. Tous droits réservés.
      </footer>
    </div>
  );
};

export default ContactPage;
