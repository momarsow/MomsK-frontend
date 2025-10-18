// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-4">À propos</h3>
          <p className="text-gray-400">
            Moms'k est votre boutique en ligne de confiance pour chaussures,
            maillots et ballons de qualité.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
          <ul>
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-white transition-colors"
              >
                Produits
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white transition-colors">
                Panier
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p>Email: contact@moms-k.com</p>
          <p>Téléphone: +221 77 123 45 67</p>
          <p>Adresse: Dakar, Sénégal</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Moms'k. Tous droits réservés.
      </div>
    </footer>
  );
}

export default Footer;
