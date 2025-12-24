import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  // Find product by ID
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page">
        <h2>Product not found</h2>
        <button onClick={() => navigate("/shop")}>Back to Shop</button>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add product multiple times based on quantity
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert(`${quantity} ${product.name}(s) added to cart!`);
  };

  const handleBuyNow = () => {
    // First add to cart
    handleAddToCart();
    // Then navigate to cart
    navigate("/cart");
  };

  return (
    <div className="page product-details-page">
      <button className="back-btn" onClick={() => navigate("/shop")}>
        ← Back to Shop
      </button>

      <div className="product-details-container">
        {/* Left - Product Image */}
        <div className="product-image-section">
          <div className="main-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="image-thumbnails">
            <div className="thumbnail active"></div>
            <div className="thumbnail"></div>
            <div className="thumbnail"></div>
          </div>
        </div>

        {/* Right - Product Info */}
        <div className="product-info-section">
          <div className="product-header">
            <h1>{product.name}</h1>
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <span className="product-rating">
                ⭐ {product.rating} ({product.reviews || 0} reviews)
              </span>
            </div>
          </div>

          <div className="product-price">
            <h2>₹{product.price}</h2>
            <span className="stock-status in-stock">
              ✅ In Stock
            </span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-features">
            <h3>Key Features</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          {/* Quantity Selector */}
          <div className="quantity-selector">
            <h3>Quantity:</h3>
            <div className="qty-controls">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <span className="qty-display">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          {/* Action Buttons - NO DISABLED ATTRIBUTE */}
          <div className="product-actions">
            <button 
              className="add-to-cart-btn" 
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>
            <button className="buy-now-btn" onClick={handleBuyNow}>
              🔥 Buy Now
            </button>
          </div>

          {/* Product Details Table */}
          <div className="product-specs">
            <h3>Product Details</h3>
            <table>
              <tbody>
                <tr>
                  <td>Product ID</td>
                  <td>#{product.id}</td>
                </tr>
                <tr>
                  <td>Category</td>
                  <td>{product.category}</td>
                </tr>
                <tr>
                  <td>Rating</td>
                  <td>{product.rating} stars</td>
                </tr>
                <tr>
                  <td>Availability</td>
                  <td>✅ In Stock</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;