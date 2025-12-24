function ProductCard({ product, addToCart }) {
  const handleAddClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addToCart) {
      addToCart(product);
    }
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <div className="product-rating-small">
        ⭐ {product.rating || 4.0}
      </div>
      <button onClick={handleAddClick}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;