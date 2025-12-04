import './ProductCard.css'

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddClick = () => {
    onAddToCart(product)
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300?text=Imagen+no+disponible'
          }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="add-to-cart-btn" onClick={handleAddClick}>
            Agregar al Carrito
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

