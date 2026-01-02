import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Header = () => {
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${searchQuery}`);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-blue-600 text-white shadow-md z-50">
      <div className="flex items-center justify-between px-4 py-2">
        <Link to="/" className="text-xl font-bold no-underline text-white">
          Relatos de Papel
        </Link>

        <div className="flex-1 mx-4 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar libros..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full px-4 py-2 rounded-md text-black bg-white border border-gray-300"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600"
            >
              🔍
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4">


          <Link to="/cart" className="relative text-white hover:text-gray-200">
            🛒
            {getItemCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {getItemCount()}
              </span>
            )}
          </Link>

        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            ☰
          </button>
          {isMenuOpen && (
            <div className="absolute top-full right-0 bg-white text-black rounded-md shadow-lg w-48">
              <Link to="/cart" className="block px-4 py-2 hover:bg-gray-100">Carrito</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;