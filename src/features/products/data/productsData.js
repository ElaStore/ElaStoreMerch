// Datos de productos del catálogo
export const products = [
  {
    id: 1,
    name: 'Blusa Formal Roja',
    category: 'blusas',
    price: 29.99,
    image: '/images/blusas/blusa1.jpg',
    description: 'Blusa formal de algodón 100%, perfecta para ocasiones especiales',
  },
  {
    id: 2,
    name: 'Blusa Casual Escarlata',
    category: 'blusas',
    price: 24.99,
    image: '/images/blusas/blusa2.jpg',
    description: 'Blusa casual de manga corta, ideal para el día a día',
  },
  {
    id: 3,
    name: 'Blusa de una pieza',
    category: 'blusas',
    price: 32.99,
    image: '/images/blusas/blusa3.jpg',
    description: 'Blusa con estampado moderno y diseño único',
  },
  {
    id: 4,
    name: 'Pantalón Clásico',
    category: 'pantalones',
    price: 49.99,
    image: '/images/pantalones/pantalon1.jpg',
    description: 'Pantalón vaquero de corte clásico, cómodo y duradero',
  },
  {
    id: 5,
    name: 'Pantalón Beige',
    category: 'pantalones',
    price: 34.99,
    image: '/images/pantalones/pantalon2.jpg',
    description: 'Pantalón chino elegante en color beige, versátil y moderno',
  },
  {
    id: 6,
    name: 'Pantalón Alineado',
    category: 'pantalones',
    price: 27.99,
    image: '/images/pantalones/pantalon3.jpg',
    description: 'Pantalón deportivo con tecnología de secado rápido',
  },
  {
    id: 7,
    name: 'Vestido Elegante de Cena',
    category: 'vestidos',
    price: 45.99,
    image: '/images/vestidos/vestido1.jpg',
    description: 'Vestido casual cómodo y versátil para cualquier ocasión',
  },
  {
    id: 8,
    name: 'Vestido Elegante',
    category: 'vestidos',
    price: 59.99,
    image: '/images/vestidos/vestido2.jpg',
    description: 'Vestido elegante perfecto para eventos especiales',
  },
  {
    id: 9,
    name: 'Vestido de Verano',
    category: 'vestidos',
    price: 39.99,
    image: '/images/vestidos/vestido3.jpg',
    description: 'Vestido ligero y fresco, ideal para el verano',
  },
  {
    id: 10,
    name: 'Falda Escarlata',
    category: 'faldas',
    price: 34.99,
    image: '/images/faldas/falda1.jpg',
    description: 'Falda plisada elegante y versátil',
  },
  {
    id: 11,
    name: 'Falda Crema',
    category: 'faldas',
    price: 42.99,
    image: '/images/faldas/falda2.jpg',
    description: 'Falda lápiz clásica para looks profesionales',
  },
  {
    id: 12,
    name: 'Falda Tinto',
    category: 'faldas',
    price: 38.99,
    image: '/images/faldas/falda3.jpg',
    description: 'Falda midi moderna y cómoda',
  },
]

export const getProductsByCategory = (category) => {
  if (!category) return products
  return products.filter((product) => product.category === category)
}

export const getProductById = (id) => {
  return products.find((product) => product.id === id)
}