import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Contact from "../pages/Contact";
import ProductDetails from "../pages/ProductDetails"; // Add this

function MainSection({
  addToCart,
  cartItems,
  increaseQty,
  decreaseQty,
  removeItem,
}) {
  return (
    <main className="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route 
          path="/cart" 
          element={
            <Cart
              cartItems={cartItems}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          } 
        />
        <Route path="/contact" element={<Contact />} />
        {/* Add this new route */}
        <Route 
          path="/product/:id" 
          element={<ProductDetails addToCart={addToCart} />} 
        />
      </Routes>
    </main>
  );
}

export default MainSection;