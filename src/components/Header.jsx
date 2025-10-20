// src/components/Header.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-red-500 font-bold transition-colors"
      : "hover:text-red-500 transition-colors";

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold text-red-500">
              Moms’k
            </NavLink>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex space-x-8 font-semibold">
            <NavLink to="/" className={linkClass}>
              Accueil
            </NavLink>
            <NavLink to="/products" className={linkClass}>
              Produits
            </NavLink>
            <NavLink to="/cart" className={linkClass}>
              Panier
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Menu Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              aria-label="Toggle menu"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-red-500 transition-colors"
            >
              {isOpen ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 p-4">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                Produits
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cart"
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                Panier
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
