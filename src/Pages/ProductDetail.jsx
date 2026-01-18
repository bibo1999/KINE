import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import useData from '../hooks/useData';
import useCartStore from '../hooks/useCartStore';
import MagneticButton from '../components/ui/MagneticButton';

const ProductDetail = () => {
  const { productId } = useParams();
  const { getProductById, loading } = useData();
  const { addItem, toggleCart } = useCartStore();

  // get product
  const product = getProductById(productId);

  // variant state (MUST start as null)
  const [selectedVariant, setSelectedVariant] = useState(null);

  // ✅ set default variant AFTER product loads
  useEffect(() => {
    if (product && product.variants?.length) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  // loading / not found guard
  if (loading || !product) {
    return (
      <div className="max-w-7xl mx-auto py-24 px-4 text-h2">
        Loading Product...
      </div>
    );
  }

  const handleAddToCart = () => {
    console.log('Adding to cart:', product);
  addItem({ ...product, selectedVariant }, 1);
  toggleCart(); // Automatically open drawer
};
  return (
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          {product.image_urls.map((url, index) => (
            <motion.img
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.6, -0.05, 0.01, 0.99],
              }}
              src={url}
              alt={`${product.name} - ${index + 1}`}
              className="w-full object-cover aspect-square"
            />
          ))}
        </div>

        {/* Product Info */}
        <div className="sticky top-24 h-fit">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-h1 mb-4"
          >
            {product.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-h2 mb-8"
          >
            £{product.price.toFixed(2)}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-body mb-8"
          >
            {product.description}
          </motion.p>

          {/* Variant Selector */}
          {selectedVariant && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8"
            >
              <p className="font-bold mb-2">
                Color: {selectedVariant.color}
              </p>

              <div className="flex space-x-3">
                {product.variants.map((variant) => (
                  <motion.button
                    key={variant.sku}
                    onClick={() => setSelectedVariant(variant)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedVariant.sku === variant.sku
                        ? 'border-fable-primary scale-110'
                        : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Add to Cart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <MagneticButton className="w-full">
  <span
    onClick={handleAddToCart}
    className="w-full block text-center py-4 bg-fable-primary text-white text-lg font-bold tracking-widest uppercase cursor-pointer"
  >
    Add to Cart
  </span>
</MagneticButton>


          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
