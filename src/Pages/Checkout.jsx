import React, { useState } from 'react';
import useCartStore from '../hooks/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const { cartItems, getTotalValue } = useCartStore();
  const totalValue = getTotalValue(); // Call the function
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, name: 'Shipping' },
    { id: 2, name: 'Payment' },
    { id: 3, name: 'Review' },
  ];

  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-h2">Shipping Information</h2>
            <input type="text" placeholder="Full Name" className="w-full p-3 border" />
            <input type="text" placeholder="Address Line 1" className="w-full p-3 border" />
            <input type="text" placeholder="City" className="w-full p-3 border" />
            <input type="text" placeholder="Postal Code" className="w-full p-3 border" />
            <button onClick={handleNext} className="w-full py-3 bg-fable-primary text-white hover:bg-fable-accent transition-colors">
              Continue to Payment
            </button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-h2">Payment Details</h2>
            <input type="text" placeholder="Card Number" className="w-full p-3 border" />
            <div className="flex space-x-4">
              <input type="text" placeholder="MM/YY" className="w-1/2 p-3 border" />
              <input type="text" placeholder="CVC" className="w-1/2 p-3 border" />
            </div>
            <button onClick={handleNext} className="w-full py-3 bg-fable-primary text-white hover:bg-fable-accent transition-colors">
              Review Order
            </button>
            <button onClick={handleBack} className="w-full py-3 text-fable-primary border border-fable-primary hover:bg-gray-100 transition-colors">
              Back to Shipping
            </button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-h2">Review & Place Order</h2>
            <p className="text-body">
              <strong>Note:</strong> This is a frontend-only UI. No actual payment will be processed.
            </p>
            <div className="border p-4">
              <h3 className="font-bold mb-2">Shipping To:</h3>
              <p>John Doe, 123 Minimalist St, City, 10001</p>
            </div>
            <button className="w-full py-4 bg-fable-accent text-white text-lg font-bold tracking-widest uppercase">
              Place Order (UI Only)
            </button>
            <button onClick={handleBack} className="w-full py-3 text-fable-primary border border-fable-primary hover:bg-gray-100 transition-colors">
              Back to Payment
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-h1 mb-12">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          {/* Step Indicator */}
          <div className="flex justify-between mb-12">
            {steps.map((s) => (
              <div key={s.id} className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 font-bold transition-all duration-500 ${
                  s.id === step ? 'bg-fable-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s.id}
                </div>
                <p className={`text-sm ${s.id === step ? 'font-bold' : 'text-gray-500'}`}>{s.name}</p>
              </div>
            ))}
          </div>

          {/* Step Content with AnimatePresence - FIXED */}
          <div className="p-8 border shadow-lg">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1 sticky top-24 p-6 bg-gray-100 h-fit">
          <h2 className="text-h2 mb-6">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between text-sm mb-2">
              <span>{item.name} (x{item.quantity})</span>
              <span>£{((item.price || 0) * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between text-lg font-bold border-t pt-4 mt-4">
            <span>Total:</span>
            <span>£{totalValue.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;