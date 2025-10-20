// src/components/Footer.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Merci pour votre inscription : ${email}`);
      setEmail("");
    } else {
      alert("Veuillez entrer votre email !");
    }
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-red-500 font-bold transition-colors"
      : "hover:text-red-500 transition-colors";

  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Section Liens */}
        <div>
          <h3 className="text-lg font-bold mb-4">Liens rapides</h3>
          <ul className="space-y-2">
            <li>
              <NavLink to="/" className={linkClass}>
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={linkClass}>
                Produits
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={linkClass}>
                Panier
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={linkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Section Newsletter */}
        <div>
          <h3 className="text-lg font-bold mb-4">Newsletter</h3>
          <p className="text-gray-400 mb-4">
            Inscrivez-vous pour recevoir nos nouveautés et promotions
            exclusives.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
            />
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all"
            >
              S’inscrire
            </button>
          </form>
        </div>

        {/* Section Réseaux sociaux */}
        <div>
          <h3 className="text-lg font-bold mb-4">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/MomskOfficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-red-500 transition-colors"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://twitter.com/MomskOfficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:text-red-500 transition-colors"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://www.instagram.com/MomskOfficial"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-red-500 transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/company/momsk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-red-500 transition-colors"
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-8 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Moms’k. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
