import { useCart } from '../../context/CartContext'
import './CartItem.css'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value, 10)
    updateQuantity(item.id, newQuantity)
  }

  const handleRemove = () => {
    removeFromCart(item.id)
  }

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150x150?text=Imagen+no+disponible'
          }}
        />
      </div>
      <div className="cart-item-info">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-description">{item.description}</p>
        <div className="cart-item-controls">
          <div className="quantity-control">
            <label htmlFor={`quantity-${item.id}`}>Cantidad:</label>
            <input
              id={`quantity-${item.id}`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={handleQuantityChange}
              className="quantity-input"
            />
          </div>
          <div className="cart-item-price">
            ${(item.price * item.quantity).toFixed(2)}
          </div>
          <button className="remove-btn" onClick={handleRemove}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem

