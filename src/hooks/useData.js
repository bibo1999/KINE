import { useState, useEffect, useCallback } from "react";
import productsData from "../Data/products.json";
import categoriesData from "../Data/categories.json";

/**
 * Custom hook to simulate fetching and caching static JSON data.
 * In a real application, this would be replaced by an API call.
 */
export default function useData() {
  const [data, setData] = useState({
    products: [],
    categories: [],
    loading: true,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setData({
        products: productsData,
        categories: categoriesData,
        loading: false,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const getProductById = useCallback(
    (id) => data.products.find((p) => p.id === id),
    [data.products]
  );

  const getProductsByCategorySlug = useCallback(
    (slug) => {
      const category = data.categories.find((c) => c.slug === slug);
      if (!category) return [];
      return data.products.filter(
        (p) => p.category_id === category.id
      );
    },
    [data.products, data.categories]
  );

  return {
    ...data,
    getProductById,
    getProductsByCategorySlug,
  };
}
