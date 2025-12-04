import { useState } from 'react'
import { products, getProductsByCategory } from '../../features/products/data/productsData'
import { useCart } from '../../features/cart/context/CartContext'
import ProductCard from '../../features/products/components/ProductCard/ProductCard'
import CartItem from '../../features/cart/components/CartItem/CartItem'
import { generateInvoicePDF } from '../../features/invoice/services/invoiceService'
import './Home.css'

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const { cartItems, addToCart, getTotalPrice, clearCart } = useCart()

  const categories = [
    { value: '', label: 'Todos' },
    { value: 'blusas', label: 'Blusas' },
    { value: 'pantalones', label: 'Pantalones' },
    { value: 'vestidos', label: 'Vestidos' },
    { value: 'faldas', label: 'Faldas' },
  ]

  const filteredProducts = getProductsByCategory(selectedCategory)

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  const handleDownloadInvoice = () => {
    if (cartItems.length === 0) {
      alert('El carrito está vacío')
      return
    }
    generateInvoicePDF(cartItems, getTotalPrice())
    clearCart()
  }

  return (
    <main className="home-page">
      <div className="home-container">
        {/* Sección de Catálogo */}
        <div className="catalog-section">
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

        {/* Sidebar del Carrito */}
        <aside className="cart-sidebar">
          <div className="cart-sidebar-content">
            <h2 className="cart-sidebar-title">Carrito de Compras</h2>
            
            {cartItems.length === 0 ? (
              <div className="empty-cart-message">
                <p>Tu carrito está vacío</p>
                <p className="empty-cart-hint">Agrega productos desde el catálogo</p>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Envío:</span>
                    <span>Gratis</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <button
                    className="download-invoice-btn"
                    onClick={handleDownloadInvoice}
                  >
                    Descargar Factura PDF
                  </button>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Home

