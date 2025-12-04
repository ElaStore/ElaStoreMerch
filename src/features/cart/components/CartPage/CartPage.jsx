import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import CartItem from '../CartItem/CartItem'
import { generateInvoicePDF } from '../../../invoice/services/invoiceService'
import './CartPage.css'

const CartPage = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart()

  const handleDownloadInvoice = () => {
    if (cartItems.length === 0) {
      alert('El carrito está vacío')
      return
    }
    generateInvoicePDF(cartItems, getTotalPrice())
    clearCart()
  }

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-container">
          <h1 className="cart-title">Carrito de Compras</h1>
          <div className="empty-cart">
            <p>Tu carrito está vacío</p>
            <Link to="/" className="continue-shopping-btn">
              Continuar Comprando
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Carrito de Compras</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h2>Resumen de Compra</h2>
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
            <Link to="/" className="continue-shopping-link">
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default CartPage

