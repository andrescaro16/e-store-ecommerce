"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300 dark:text-gray-600"
        }`}
      />
    ));
  };

  const isLowStock = product.stock <= 10;

  return (
    <Card className="group overflow-hidden hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <Link href={`/product/${product.id}`} className="block" aria-label={`Ver detalles de ${product.name}`}>
        <div className="relative">
          <div className="relative h-64 w-full overflow-hidden">
            <Image
              src={product.image}
              alt={`Imagen de ${product.name}`}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.featured && (
              <Badge className="bg-black dark:bg-white text-white dark:text-black">Destacado</Badge>
            )}
            {isLowStock && (
              <Badge variant="destructive">¡Pocas unidades!</Badge>
            )}
            {product.stock === 0 && (
              <Badge variant="secondary" className="bg-gray-500 text-white">Agotado</Badge>
            )}
          </div>

          {/* Quick Add Button */}
          {product.stock > 0 && (
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                size="icon" 
                variant="secondary" 
                className="rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-lg"
                onClick={handleAddToCart}
                aria-label={`Añadir ${product.name} al carrito rápidamente`}
              >
                <Plus className="h-4 w-4 text-gray-900 dark:text-gray-100" />
              </Button>
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 transition-colors duration-200">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex" role="img" aria-label={`Calificación: ${product.rating} de 5 estrellas`}>
              {renderStars(product.rating)}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-200">({product.rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-200">
              ${product.price.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-200">
              Stock: {product.stock}
            </div>
          </div>
        </CardContent>
      </Link>

      {/* Add to Cart Button - Outside Link to prevent nesting */}
      <div className="px-4 pb-4">
        <Button
          className="w-full bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
          disabled={product.stock === 0}
          onClick={handleAddToCart}
          aria-label={product.stock === 0 ? `${product.name} está agotado` : `Añadir ${product.name} al carrito`}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.stock === 0 ? "Agotado" : "Añadir al Carrito"}
        </Button>
      </div>
    </Card>
  );
}
