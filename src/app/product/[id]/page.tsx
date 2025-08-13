'use client';

import { useState, use as usePromise } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getProductById, categories } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Home, ChevronRight, ChevronLeft, Star, Check, X, Minus, Plus, ShoppingCart } from 'lucide-react';

interface ProductPageProps { params: Promise<{ id: string }> }

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = usePromise(params);
  const { dispatch } = useCart();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const product = getProductById(id);
  const category = product ? categories.find(c => c.id === product.category) : undefined;
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-semibold">Producto no encontrado</h1>
          <Button asChild>
            <Link href="/">Volver al inicio</Link>
          </Button>
        </div>
      </div>
    );
  }
  const isLow = product.stock <= 10; const out = product.stock === 0;

  const stars = (r: number) => [...Array(5)].map((_, i) => (
    <Star key={i} className={`h-5 w-5 ${i < Math.floor(r) ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
  ));

  const changeQty = (d: number) => setQty(q => Math.min(product.stock, Math.max(1, q + d)));

  const addToCart = () => {
    if (out) return; setAdding(true);
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_ITEM', payload: product });
    setTimeout(() => setAdding(false), 400);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300" aria-label="Breadcrumb">
            <Link href="/" className="flex items-center hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">
              <Home className="w-4 h-4 mr-1" /> Inicio
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/category/${product.category}`} className="hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 rounded">{category?.name}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-white font-medium truncate max-w-[160px]" aria-current="page">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" asChild className="mb-6 -ml-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
          <Link href={`/category/${product.category}`}><ChevronLeft className="w-4 h-4 mr-2" />Volver</Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Imagen */}
          <div className="relative">
            <div className="relative h-96 lg:h-[600px] w-full overflow-hidden rounded-lg bg-white dark:bg-gray-800">
              <Image src={product.image} alt={`Imagen de ${product.name}`} fill className="object-cover" priority />
            </div>
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && <Badge className="bg-black dark:bg-white text-white dark:text-black">Destacado</Badge>}
              {isLow && !out && <Badge variant="destructive">¡Pocas unidades!</Badge>}
              {out && <Badge variant="secondary">Agotado</Badge>}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex" role="img" aria-label={`Calificación ${product.rating} de 5`}>{stars(product.rating)}</div>
                <span className="text-lg text-gray-600 dark:text-gray-400">{product.rating} ({Math.floor(Math.random()*500+50)} reseñas)</span>
              </div>
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">${product.price.toLocaleString()}</div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Descripción</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {out ? (<><X className="w-5 h-5 text-red-500" /><span className="text-red-600 font-medium">No disponible</span></>) : (<><Check className="w-5 h-5 text-green-500" /><span className="text-green-600 font-medium">Disponible</span></>)}
                </div>
                <span className="text-gray-600 dark:text-gray-400">Stock: {product.stock}</span>
              </CardContent>
            </Card>

            {!out && (
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cantidad:</label>
                <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg">
                  <Button variant="ghost" size="sm" onClick={() => changeQty(-1)} disabled={qty<=1} className="h-10 w-10" aria-label="Disminuir cantidad"><Minus className="h-4 w-4" /></Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center text-gray-900 dark:text-white font-medium">{qty}</span>
                  <Button variant="ghost" size="sm" onClick={() => changeQty(1)} disabled={qty>=product.stock} className="h-10 w-10" aria-label="Aumentar cantidad"><Plus className="h-4 w-4" /></Button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <Button onClick={addToCart} disabled={out || adding} size="lg" className="w-full bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black py-6 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                {adding ? (<><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mr-2" />Añadiendo...</>) : (<><ShoppingCart className="w-5 h-5 mr-2" />{out ? 'Producto Agotado' : `Añadir al Carrito (${qty})`}</>)}
              </Button>
              {!out && <p className="text-sm text-gray-500 dark:text-gray-400 text-center">Envío gratuito en pedidos superiores a $500</p>}
            </div>

            <div className="border-t dark:border-gray-700 pt-6 space-y-2 text-gray-600 dark:text-gray-300">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Características</h3>
              <Feature text="Garantía de 1 año" />
              <Feature text="Envío express disponible" />
              <Feature text="Devoluciones gratuitas" />
              <Feature text="Soporte técnico especializado" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /><span>{text}</span></div>
  );
}
