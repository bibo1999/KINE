import React from 'react';
import { motion } from 'framer-motion';

/**
 * PageWrapper component to handle full-page transitions using Framer Motion.
 * This is a simplified version; for a true Fable-like experience, this would
 * be replaced with a complex GSAP timeline orchestrated by a custom hook.
 */
const transition = { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.9] };

const variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: transition },
  exit: { opacity: 0, y: -20, transition: transition },
};

const PageWrapper = ({ children }) => {
  return (
    <motion.main
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      className="min-h-screen pt-20" // Add padding for fixed header
    >
      {children}
    </motion.main>
  );
};

export default PageWrapper;
