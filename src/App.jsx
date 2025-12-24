import { useState } from "react";
import Header from "./components/Header";
import MainSection from "./components/MainSection";
import Footer from "./components/Footer";

function App() {
  const [cartItems, setCartItems] = useState([]);

  // FIXED: Add to cart with quantity
  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // If item already exists, increase quantity
      setCartItems(
        cartItems.map(item =>
          item.id === product.id 
            ? { ...item, qty: (item.qty || 1) + 1 } 
            : item
        )
      );
    } else {
      // If new item, add with quantity 1
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  // Increase quantity
  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, (item.qty || 1) - 1) } : item
        )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <>
      <Header cartCount={cartItems.reduce((sum, item) => sum + (item.qty || 1), 0)} />
      <MainSection
        addToCart={addToCart}
        cartItems={cartItems}
        increaseQty={increaseQty}
        decreaseQty={decreaseQty}
        removeItem={removeItem}
      />
      <Footer />
    </>
  );
}

export default App;