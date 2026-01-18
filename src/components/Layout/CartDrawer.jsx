import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { X, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../../hooks/useCartStore';

const CartDrawer = () => {
  const { isCartOpen, toggleCart, cartItems, getTotalValue, removeItem, updateQuantity } = useCartStore();
  const drawerRef = useRef(null);
  const overlayRef = useRef(null);
  const navigate = useNavigate();

  // Calculate total value
  const totalValue = getTotalValue();

  // GSAP animation for the drawer
  useEffect(() => {
    const drawer = drawerRef.current;
    const overlay = overlayRef.current;

    if (isCartOpen) {
      // Animate in
      gsap.to(overlay, { opacity: 1, duration: 0.3, pointerEvents: 'auto' });
      gsap.to(drawer, { x: '0%', duration: 0.6, ease: 'power3.out' });
    } else {
      // Animate out
      gsap.to(drawer, { x: '100%', duration: 0.6, ease: 'power3.inOut' });
      gsap.to(overlay, { opacity: 0, duration: 0.3, delay: 0.3, pointerEvents: 'none' });
    }
  }, [isCartOpen]);

  const handleProceedToCheckout = () => {
    toggleCart(); // close the drawer
    navigate('/checkout'); // navigate safely
  };

  const handleIncrement = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
      updateQuantity(itemId, item.quantity + 1);
    }
  };

  const handleDecrement = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
      updateQuantity(itemId, item.quantity - 1);
    }
  };

  // Render nothing if not mounted to the DOM yet
  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-fable-primary/50 z-[99] opacity-0 pointer-events-none"
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-full w-full max-w-md bg-fable-secondary shadow-2xl z-[100] transform translate-x-full p-6 flex flex-col"
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-200">
          <h2 className="text-h2">Your Cart</h2>
          <button onClick={toggleCart} className="p-2 hover:text-fable-accent transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto py-4 space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-body text-gray-500">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-start space-x-4 pb-4 border-b">
                <img src={item.image_urls[0]} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-grow">
                  <p className="font-medium mb-1">{item.name}</p>
                  {item.selectedVariant && (
                    <p className="text-xs text-gray-500 mb-2">Color: {item.selectedVariant.color}</p>
                  )}
                  <p className="text-sm font-bold mb-2">£{(item.price || 0).toFixed(2)}</p>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleDecrement(item.id)}
                      className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrement(item.id)}
                      className="w-7 h-7 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                
                {/* Item Total & Remove */}
                <div className="flex flex-col items-end space-y-2">
                  <p className="text-sm font-bold">£{((item.price || 0) * item.quantity).toFixed(2)}</p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-xs text-red-500 hover:text-red-700 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary & Actions */}
        <div className="pt-4 border-t border-gray-200 space-y-3">
          <div className="flex justify-between text-lg font-bold">
            <span>Subtotal:</span>
            <span>£{totalValue.toFixed(2)}</span>
          </div>

          <button
            onClick={handleProceedToCheckout}
            disabled={cartItems.length === 0}
            className="block w-full text-center py-3 bg-fable-primary text-white hover:bg-fable-accent transition-colors rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Proceed to Checkout
          </button>

          <button
            onClick={toggleCart}
            className="block w-full text-center py-2 text-sm text-fable-primary hover:text-fable-accent"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>,
    document.body
  );
};

export default CartDrawer;