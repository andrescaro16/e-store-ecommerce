export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  stock: number;
  category: string;
  featured: boolean;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: "Electrónicos",
    image:
      "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400&h=300&fit=crop",
    productCount: 5,
  },
  {
    id: "clothing",
    name: "Ropa y Moda",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    productCount: 4,
  },
  {
    id: "home",
    name: "Hogar y Jardín",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    productCount: 3,
  },
];

export const products: Product[] = [
  // Electronics
  {
    id: "1",
    name: "iPhone 15 Pro Max",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    rating: 4.8,
    stock: 25,
    category: "electronics",
    featured: true,
    description:
      "El iPhone más avanzado con chip A17 Pro, cámara de 48MP, pantalla Super Retina XDR de 6.7 pulgadas y batería de larga duración. Perfecto para profesionales y usuarios exigentes.",
  },
  {
    id: "2",
    name: "MacBook Air M2",
    price: 1199,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    rating: 4.9,
    stock: 15,
    category: "electronics",
    featured: true,
    description:
      "Portátil ultradelgado con chip M2 de Apple, pantalla Liquid Retina de 13.6 pulgadas, hasta 18 horas de batería y diseño completamente silencioso. Ideal para trabajo y creatividad.",
  },
  {
    id: "3",
    name: "AirPods Pro 2",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop",
    rating: 4.7,
    stock: 50,
    category: "electronics",
    featured: false,
    description:
      "Auriculares inalámbricos con cancelación activa de ruido, audio espacial personalizado, resistencia al sudor y estuche de carga MagSafe. La experiencia auditiva definitiva.",
  },
  {
    id: "4",
    name: "Samsung 4K Smart TV",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    rating: 4.5,
    stock: 12,
    category: "electronics",
    featured: true,
    description:
      "Smart TV de 55 pulgadas con resolución 4K UHD, tecnología QLED, HDR10+ y acceso a todas las plataformas de streaming. Transforma tu sala de estar en un cine.",
  },
  {
    id: "5",
    name: "PlayStation 5",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    rating: 4.9,
    stock: 8,
    category: "electronics",
    featured: true,
    description:
      "Consola de videojuegos de nueva generación con SSD ultrarrápido, gráficos Ray Tracing, audio 3D y retrocompatibilidad con PS4. Vive la próxima generación de gaming.",
  },

  // Clothing
  {
    id: "6",
    name: "Chaqueta de Cuero Premium",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
    rating: 4.6,
    stock: 20,
    category: "clothing",
    featured: true,
    description:
      "Chaqueta de cuero genuino con acabado premium, forro interior suave, múltiples bolsillos y corte moderno. Un clásico atemporal que nunca pasa de moda.",
  },
  {
    id: "7",
    name: "Jeans Denim Clásico",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    rating: 4.4,
    stock: 35,
    category: "clothing",
    featured: false,
    description:
      "Jeans de mezclilla 100% algodón con corte clásico, costuras reforzadas y lavado vintage. Cómodos y duraderos, perfectos para el uso diario.",
  },
  {
    id: "8",
    name: "Sneakers Deportivos",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    rating: 4.7,
    stock: 28,
    category: "clothing",
    featured: true,
    description:
      "Zapatillas deportivas con tecnología de amortiguación avanzada, suela antideslizante y materiales transpirables. Ideales para deporte y casual.",
  },
  {
    id: "9",
    name: "Vestido Elegante",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop",
    rating: 4.5,
    stock: 18,
    category: "clothing",
    featured: false,
    description:
      "Vestido elegante de corte midi con tela fluida de alta calidad, perfecto para ocasiones especiales. Diseño sofisticado que realza tu figura.",
  },

  // Home
  {
    id: "10",
    name: "Sofá Modular Gris",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    rating: 4.6,
    stock: 6,
    category: "home",
    featured: true,
    description:
      "Sofá modular de 3 plazas con tapizado en tela premium, estructura sólida de madera y cojines de espuma de alta densidad. Comodidad y estilo para tu hogar.",
  },
  {
    id: "11",
    name: "Lámpara de Mesa LED",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    rating: 4.3,
    stock: 22,
    category: "home",
    featured: false,
    description:
      "Lámpara de mesa con tecnología LED regulable, base de metal acabado mate, control táctil y bajo consumo energético. Iluminación perfecta para cualquier ambiente.",
  },
  {
    id: "12",
    name: "Plantas Decorativas Set",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
    rating: 4.8,
    stock: 40,
    category: "home",
    featured: true,
    description:
      "Set de 3 plantas decorativas de interior con macetas de cerámica incluidas. Fáciles de cuidar, purifican el aire y añaden vida natural a tu hogar.",
  },
];

export const getFeaturedProducts = () =>
  products.filter((product) => product.featured);
export const getProductsByCategory = (categoryId: string) =>
  products.filter((product) => product.category === categoryId);
export const getProductById = (id: string) =>
  products.find((product) => product.id === id);
