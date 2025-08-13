'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categories, getProductsByCategory } from "@/data/products";
import { SortControls } from "@/components/SortControls";
import { EmptyState, ProductGridSkeleton } from "@/components/LoadingStates";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [isLoading, setIsLoading] = useState(false);

  const category = categories.find((cat) => cat.id === params.slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(params.slug);

  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'price':
        return sorted.sort((a, b) => a.price - b.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'name':
      default:
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [products, sortBy]);

  const handleSortChange = (newSortBy: 'name' | 'price' | 'rating') => {
    setIsLoading(true);
    setSortBy(newSortBy);
    // Simulate loading for better UX
    setTimeout(() => setIsLoading(false), 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300" role="navigation" aria-label="Navegación por páginas">
            <Link
              href="/"
              className="flex items-center hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              aria-label="Ir a la página de inicio"
            >
              <Home className="w-4 h-4 mr-1" />
              Inicio
            </Link>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
            <span className="text-gray-900 dark:text-white font-medium">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-200">
            {category.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-200">
            Explora nuestra selección de {category.productCount} productos en la
            categoría {category.name}
          </p>
        </div>

        {/* Sort Controls */}
        {products.length > 0 && (
          <div className="mb-8 flex justify-between items-center">
            <p className="text-gray-600 dark:text-gray-300 transition-colors duration-200">
              {sortedProducts.length} producto{sortedProducts.length !== 1 ? 's' : ''} encontrado{sortedProducts.length !== 1 ? 's' : ''}
            </p>
            <SortControls sortBy={sortBy} onSortChange={handleSortChange} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && <ProductGridSkeleton />}

        {/* Products Grid */}
        {!isLoading && (
          <>
            {sortedProducts.length > 0 ? (
              <div 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                role="grid"
                aria-label={`Productos en la categoría ${category.name}`}
              >
                {sortedProducts.map((product) => (
                  <div key={product.id} role="gridcell">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="Vuelve pronto para ver nuevos productos en esta categoría." />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categories.find((cat) => cat.id === params.slug);

  if (!category) {
    return {
      title: "Categoría no encontrada",
    };
  }

  return {
    title: `${category.name} - E-Store`,
    description: `Descubre los mejores productos en ${category.name}. ${category.productCount} productos disponibles.`,
  };
}
