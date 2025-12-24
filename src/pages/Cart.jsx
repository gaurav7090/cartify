function Cart({ cartItems, increaseQty, decreaseQty, removeItem }) {
  // Calculate total correctly
  const total = cartItems.reduce((sum, item) => {
    const price = item.price || 0;
    const qty = item.qty || 1; // Default to 1 if qty doesn't exist
    return sum + (price * qty);
  }, 0);

  // If no items in cart
  if (cartItems.length === 0) {
    return (
      <div className="page cart-page">
        <h1>Your Shopping Cart</h1>
        <div className="empty-cart">
          <p>🛒 Your cart is empty</p>
          <a href="/shop" className="continue-shopping">
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <h1>Your Shopping Cart</h1>
      
      <div className="cart-items-container">
        {cartItems.map((item) => {
          // Get quantity (default to 1 if not set)
          const qty = item.qty || 1;
          const itemTotal = (item.price || 0) * qty;
          
          return (
            <div key={`${item.id}-${Math.random()}`} className="cart-item">
              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />
              
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p className="price">₹{item.price}</p>
                
                {/* Quantity Controls */}
                <div className="qty-section">
                  <div className="qty-controls">
                    <button 
                      onClick={() => decreaseQty(item.id)}
                      disabled={qty <= 1}
                    >
                      −
                    </button>
                    <span className="qty-display">{qty}</span>
                    <button onClick={() => increaseQty(item.id)}>
                      +
                    </button>
                  </div>
                  
                  <p className="item-total">Item Total: ₹{itemTotal}</p>
                </div>
                
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove Item
                </button>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Order Summary */}
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-row">
          <span>Subtotal ({cartItems.length} items)</span>
          <span>₹{total}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>₹{total > 999 ? "FREE" : "99"}</span>
        </div>
        <div className="summary-row">
          <span>Tax (18%)</span>
          <span>₹{(total * 0.18).toFixed(2)}</span>
        </div>
        <div className="summary-row total-row">
          <span><strong>Total Amount</strong></span>
          <span><strong>₹{(total + (total * 0.18) + (total > 999 ? 0 : 99)).toFixed(2)}</strong></span>
        </div>
        
        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;