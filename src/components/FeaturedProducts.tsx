'use client';

import { useMemo } from 'react';
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/data/products";
import { EmptyState } from "@/components/LoadingStates";

interface FeaturedProductsProps {
  searchTerm?: string;
}

export default function FeaturedProducts({ searchTerm = '' }: FeaturedProductsProps) {
  const featuredProducts = getFeaturedProducts();
  
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return featuredProducts;
    
    return featuredProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [featuredProducts, searchTerm]);

  return (
    <section id="productos-destacados" className="py-12 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-200">
            {searchTerm ? `Resultados para "${searchTerm}"` : 'Productos Destacados'}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-200">
            {searchTerm 
              ? `${filteredProducts.length} producto${filteredProducts.length !== 1 ? 's' : ''} encontrado${filteredProducts.length !== 1 ? 's' : ''}`
              : 'Los mejores productos seleccionados especialmente para ti con la mejor calidad y precio'
            }
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState message={searchTerm ? 'Intenta con otros términos de búsqueda' : 'No hay productos destacados disponibles'} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
