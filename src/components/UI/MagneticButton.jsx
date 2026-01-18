import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Magnetic Button component using Framer Motion for a subtle, premium hover effect.
 * The button follows the cursor slightly when hovered over.
 */
const MagneticButton = ({ children, className = '' }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    
    // Calculate center of the button
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Calculate how far the cursor is from the center (max 15px movement)
    const x = (clientX - centerX) / 5;
    const y = (clientY - centerY) / 5;

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative inline-block ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;
