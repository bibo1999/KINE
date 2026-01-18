import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * ProductCard component with Framer Motion for subtle hover effects.
 * Simulates a premium product listing card.
 */
const ProductCard = ({ product }) => {
  const { id, name, price, image_urls } = product;

  // Framer Motion variants for the image hover effect
  const imageVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: { scale: 1.05, rotate: 0.5, transition: { duration: 0.4, ease: [0.6, -0.05, 0.01, 0.99] } },
  };

  // Framer Motion variants for the text
  const textVariants = {
    initial: { y: 0 },
    hover: { y: -5, transition: { duration: 0.3 } },
  };

  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      className="group cursor-pointer block"
    >
      <Link to={`/product/${id}`}>
        {/* Image Container with subtle scale/rotate on hover */}
        <div className="overflow-hidden aspect-square bg-gray-100 mb-4">
          <motion.img
            src={image_urls[0]} // Use the first image as the main one
            alt={name}
            variants={imageVariants}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Container with subtle lift on hover */}
        <motion.div variants={textVariants}>
          <h3 className="text-lg font-sans font-medium">{name}</h3>
          <p className="text-sm text-gray-500">£{price.toFixed(2)}</p>
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
