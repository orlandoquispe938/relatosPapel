import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart, getTotal } = useCart();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const handleQuantityChange = (id, quantity) => {
    updateQuantity(id, quantity);
  };

  const handleRemove = (id) => {
    removeFromCart(id);
  };

  const handleApplyCoupon = async () => {
    if (!coupon) return;
    // Mock coupon application
    setApplyingCoupon(true);
    setTimeout(() => {
      setDiscount(getTotal() * 0.1); // 10% discount
      setApplyingCoupon(false);
    }, 1000);
  };

  const subtotal = getTotal();
  const total = subtotal - discount;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Carrito de Compras</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Tu carrito está vacío.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-md mb-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-gray-600">por {item.author}</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold">S/.{item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                      className="w-12 text-center border rounded"
                      min="1"
                    />
                    <button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Código de Cupón"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded mb-2"
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={applyingCoupon}
                  className="w-full bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 disabled:opacity-50"
                >
                  {applyingCoupon ? 'Aplicando...' : 'Aplicar'}
                </button>
              </div>
              <div className="space-y-2">
                <p>Subtotal: S/.{subtotal.toFixed(2)}</p>
                {discount > 0 && (
                  <p>Descuento: -S/.{discount.toFixed(2)}</p>
                )}
                <hr />
                <p className="text-xl font-bold">Total: S/.{total.toFixed(2)}</p>
              </div>
              <Link
                to="/checkout"
                className="w-full bg-blue-600 text-white py-3 rounded text-center block mt-4 hover:bg-blue-700"
              >
                Proceder al Pago
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;