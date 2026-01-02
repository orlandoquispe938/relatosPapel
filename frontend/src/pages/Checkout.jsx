import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useCart } from '../contexts/CartContext';

const Checkout = () => {
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [paymentMethod, setPaymentMethod] = useState('CARD');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    // Mock order processing
    setTimeout(() => {
      alert('Pedido realizado con éxito!');
      clearCart();
      navigate('/');
      setLoading(false);
    }, 2000);
  };

  const total = getTotal();


  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
              <h2 className="text-xl font-semibold mb-4">Información de Envío</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('firstName', { required: 'Nombre requerido' })}
                  />
                  {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Apellido</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('lastName', { required: 'Apellido requerido' })}
                  />
                  {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 mb-2">Dirección</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('address', { required: 'Dirección requerida' })}
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Ciudad</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('city', { required: 'Ciudad requerida' })}
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">País</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.country ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('country', { required: 'País requerido' })}
                  />
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Código Postal</label>
                  <input
                    type="text"
                    className={`w-full px-3 py-2 border rounded ${errors.zip ? 'border-red-500' : 'border-gray-300'}`}
                    {...register('zip', { required: 'Código postal requerido' })}
                  />
                  {errors.zip && <p className="text-red-500 text-sm mt-1">{errors.zip.message}</p>}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Método de Pago</h2>
              <div className="space-y-2 mb-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="CARD"
                    checked={paymentMethod === 'CARD'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-2"
                  />
                  Tarjeta de Crédito
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="PAYPAL"
                    checked={paymentMethod === 'PAYPAL'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-2"
                  />
                  PayPal
                </label>
              </div>
              {paymentMethod === 'CARD' && (
                <div className="border p-4 rounded">
                  <p className="text-gray-600">Información de tarjeta (simulado)</p>
                  <input
                    type="text"
                    placeholder="Número de tarjeta"
                    className="w-full px-3 py-2 border rounded mb-2"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-3 py-2 border rounded"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="px-3 py-2 border rounded"
                    />
                  </div>
                </div>
              )}
              {paymentMethod === 'PAYPAL' && (
                <p className="text-gray-600">Integración PayPal (placeholder)</p>
              )}
            </div>
          </div>

          <div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
              <div className="space-y-2 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.title} x{item.quantity}</span>
                    <span>S/.{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr className="my-2" />
              <p className="text-xl font-bold">Total: S/.{total.toFixed(2)}</p>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded mt-4 hover:bg-blue-700 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Procesando...' : 'Confirmar Pedido'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;