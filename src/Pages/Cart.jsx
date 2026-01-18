import React from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../hooks/useCartStore';
import { X } from 'lucide-react';

const Cart = () => {
  const { cartItems, getTotalValue, removeItem, clearCart } = useCartStore();
  const totalValue = getTotalValue(); // Call the function

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 min-h-[60vh]">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-h1">Your Cart</h1>
        {cartItems.length > 0 && (
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-700 underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-300">
          <p className="text-h2 text-gray-500 mb-4">Your bag is empty.</p>
          <Link to="/shop" className="text-body text-fable-primary underline hover:text-fable-accent">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex border-b pb-4">
                <img
                  src={item.image_urls[0]}
                  alt={item.name}
                  className="w-32 h-32 object-cover mr-6"
                />
                <div className="flex-grow">
                  <h2 className="text-xl font-medium">{item.name}</h2>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  <p className="text-lg font-bold mt-2">£{((item.price || 0) * item.quantity).toFixed(2)}</p>
                </div>
                <button onClick={() => removeItem(item.id)} className="p-2 self-start text-gray-500 hover:text-red-500 transition-colors">
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1 sticky top-24 p-6 bg-gray-100 h-fit">
            <h2 className="text-h2 mb-6">Order Summary</h2>
            <div className="flex justify-between text-body mb-2">
              <span>Subtotal:</span>
              <span>£{totalValue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-body mb-6">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t pt-4">
              <span>Total:</span>
              <span>£{totalValue.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center py-4 mt-8 bg-fable-primary text-white text-lg font-bold tracking-widest uppercase hover:bg-fable-accent transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;