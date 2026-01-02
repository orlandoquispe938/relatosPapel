import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="max-w-sm bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex-grow">
        <h3 className="text-lg font-semibold truncate">{product.title}</h3>
        <p className="text-gray-600 truncate">por {product.author}</p>
        <div className="flex items-center my-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
            ))}
          </div>
          <span className="ml-2 text-sm">({product.rating})</span>
        </div>
        <p className="text-blue-600 font-bold">S/.{product.price.toFixed(2)}</p>
      </div>
      <div className="p-4 pt-0 flex justify-between items-center">
        <button
          onClick={handleAddToCart}
          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
        >
          🛒 Agregar
        </button>
        <Link to={`/product/${product.id}`} className="text-blue-600 hover:text-blue-800 text-sm">
          Ver Detalles
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;