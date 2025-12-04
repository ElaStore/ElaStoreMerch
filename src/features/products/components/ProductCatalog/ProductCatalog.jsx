import { useState } from 'react'
import { products, getProductsByCategory } from '../../data/productsData'
import { useCart } from '../../../cart/context/CartContext'
import ProductCard from '../ProductCard/ProductCard'
import './ProductCatalog.css'

const ProductCatalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const { addToCart } = useCart()

  const categories = [
    { value: '', label: 'Todos' },
    { value: 'camisas', label: 'Camisas' },
    { value: 'pantalones', label: 'Pantalones' },
    { value: 'maquillaje', label: 'Maquillaje' },
  ]

  const filteredProducts = getProductsByCategory(selectedCategory)

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  return (
    <main className="product-catalog">
      <div className="catalog-container">
        <h1 className="catalog-title">Catálogo de Productos</h1>
        
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </main>
  )
}

export default ProductCatalog

