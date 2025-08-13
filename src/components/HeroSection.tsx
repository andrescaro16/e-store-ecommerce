import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  Shield,
  HeadphonesIcon,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-gray-900 to-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop')",
        }}
        role="img"
        aria-label="Imagen de fondo mostrando productos de la tienda"
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Descubre los
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                  Mejores Productos
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-lg">
                Encuentra todo lo que necesitas en nuestra tienda online.
                Calidad garantizada, envío rápido y los mejores precios del
                mercado.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-gray-100 text-lg px-8 py-4 focus:ring-2 focus:ring-offset-2 focus:ring-white"
                asChild
              >
                <Link href="#productos-destacados" aria-label="Ver productos destacados">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Explorar Productos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black text-lg px-8 py-4 focus:ring-2 focus:ring-offset-2 focus:ring-white"
                asChild
              >
                <Link href="/deals" aria-label="Ver ofertas especiales">
                  Ver Ofertas
                </Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Truck className="h-8 w-8 text-white" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Envío Gratis</p>
                  <p className="text-sm text-gray-300">En compras +$500</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-white" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Compra Segura</p>
                  <p className="text-sm text-gray-300">100% Protegida</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <HeadphonesIcon className="h-8 w-8 text-white" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Soporte 24/7</p>
                  <p className="text-sm text-gray-300">Siempre disponible</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Could add an image or video */}
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-3xl"></div>
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      Productos disponibles
                    </span>
                    <span className="text-2xl font-bold">12,000+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      Clientes satisfechos
                    </span>
                    <span className="text-2xl font-bold">50,000+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      Años de experiencia
                    </span>
                    <span className="text-2xl font-bold">10+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
