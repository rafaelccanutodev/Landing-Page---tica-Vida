import React from 'react';
import logo from '../assets/logo.png';
export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        {/* Logo */}
        <div className="flex lg:flex-1">
          <a href="#">
            <img src={logo} alt="Óticas Vida" className="h-8 w-auto" />
          </a>
        </div>

        {/* Menu */}
        <ul className="hidden lg:flex gap-8">
          <li>
            <a href="#home" className="text-lg font-semibold hover:shadow-lg">
              Home
            </a>
          </li>

          <li>
            <a href="#products" className="text-lg font-semibold hover:shadow-lg">
              Produtos
            </a>
          </li>

          <li>
            <a href="#about" className="text-lg font-semibold hover:shadow-lg">
              Sobre
            </a>
          </li>

          <li>
            <a href="#footer" className="text-lg font-semibold hover:shadow-lg">
              Contato
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}