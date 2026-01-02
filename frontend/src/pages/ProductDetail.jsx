import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import ReviewCard from '../components/ReviewCard';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products.js';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = () => {
      try {
        setLoading(true);
        setError(null);
        const productData = products.find(p => p.id === parseInt(id));
        if (productData) {
          setProduct(productData);
          setReviews(productData.reviews || []);

          // Fetch related products, assuming same category
          const related = products.filter(p => p.categoryId === productData.categoryId && p.id !== parseInt(id)).slice(0, 3);
          setRelatedProducts(related);
        } else {
          setError('Producto no encontrado');
        }
      } catch (err) {
        setError('Failed to load product');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center mt-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h6 className="text-center mt-4 text-red-600">{error || 'Producto no encontrado'}</h6>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            className="w-full h-auto max-h-96 object-cover rounded-lg"
            src={product.image}
            alt={product.title}
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <h2 className="text-xl text-gray-600 mb-4">por {product.author}</h2>
          <div className="flex items-center mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-yellow-400 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="ml-2">({product.rating})</span>
          </div>
          <p className="text-2xl font-bold text-blue-600 mb-4">S/.{product.price.toFixed(2)}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <div className="flex items-center mb-4">
            <button
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 text-center border border-gray-300 rounded mx-2"
              min="1"
            />
            <button
              className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            onClick={handleAddToCart}
          >
            Agregar al Carrito
          </button>
        </div>
      </div>

      <hr className="my-8" />

      <h3 className="text-2xl font-bold mb-4">Reseñas</h3>
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}

      <hr className="my-8" />

      <h3 className="text-2xl font-bold mb-4">Productos Relacionados</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {relatedProducts.map((related) => (
          <ProductCard key={related.id} product={related} />
        ))}
      </div>
    </div>
  );
};

export default ProductDetail;