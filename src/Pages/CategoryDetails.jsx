import React from 'react';
import { useParams } from 'react-router-dom';
import useData from '../hooks/useData';
import ProductCard from '../components/product/ProductCard';
import { motion } from 'framer-motion';

const CategoryDetail = () => {
  const { categorySlug } = useParams();
  const { categories, getProductsByCategorySlug, loading } = useData();

  if (loading) {
    return <div className="max-w-7xl mx-auto py-24 px-4 text-h2">Loading Products...</div>;
  }

  const products = getProductsByCategorySlug(categorySlug);
  const category = categories.find(c => c.slug === categorySlug);

  if (!category) {
    return <div className="max-w-7xl mx-auto py-24 px-4 text-h2">Category Not Found</div>;
  }

  // Framer Motion variants for staggered grid entry
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.6, -0.05, 0.01, 0.99] } },
  };

  return (
    <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
      <h1 className="text-h1 mb-4">{category.name}</h1>
      <p className="text-body mb-12 max-w-3xl">{category.description}</p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12"
      >
        {products.map((product) => (
          <motion.div key={product.id} variants={itemVariants}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default CategoryDetail;
