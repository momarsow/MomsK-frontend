// src/components/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4 md:px-8">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Moms'k
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Accueil
          </Link>
          <Link
            to="/products"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Produits
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
          {/* Panier */}
          <Link
            to="/cart"
            className="text-gray-700 hover:text-blue-600 transition-colors flex items-center"
          >
            <ShoppingCartIcon className="w-6 h-6 mr-1" />
            <span className="hidden sm:inline">Panier</span>
          </Link>
        </nav>

        {/* Hamburger mobile */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white shadow-md px-4 pb-4">
          <Link
            to="/"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            Accueil
          </Link>
          <Link
            to="/products"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            Produits
          </Link>
          <Link
            to="/contact"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/cart"
            className="block py-2 text-gray-700 hover:text-blue-600 transition-colors flex items-center"
          >
            <ShoppingCartIcon className="w-6 h-6 mr-1" /> Panier
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
