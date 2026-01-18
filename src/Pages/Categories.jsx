import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useData from '../hooks/useData';
import ImageReveal from '../components/ui/ImageReveal';

const Categories = () => {
  const { categories, loading } = useData();

  if (loading) {
    return <div className="max-w-7xl mx-auto py-24 px-4 text-h2">Loading Categories...</div>;
  }

  // Framer Motion variants for staggered grid entry
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] } },
  };

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-h1 mb-16">Shop All Collections</h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
      >
        {categories.map((category) => (
          <motion.div key={category.id} variants={itemVariants}>
            <Link to={`/shop/${category.slug}`} className="group block">
              <div className="overflow-hidden mb-4">
                <ImageReveal
                  src={category.hero_image_url}
                  alt={category.name}
                  className="aspect-square"
                />
              </div>
              <h2 className="text-h2 group-hover:text-fable-accent transition-colors">{category.name}</h2>
              <p className="text-body text-gray-500">{category.description}</p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Categories;
