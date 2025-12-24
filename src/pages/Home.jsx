import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  
  const categories = [
    { id: "all", name: "All Products", icon: "🛒", color: "#FF9F00" },
    { id: "mobiles", name: "Mobiles", icon: "📱", color: "#2196F3" },
    { id: "fashion", name: "Fashion", icon: "👕", color: "#E91E63" },
    { id: "electronics", name: "Electronics", icon: "💻", color: "#4CAF50" },
    { id: "home", name: "Home", icon: "🏠", color: "#795548" },
    { id: "grocery", name: "Grocery", icon: "🛒", color: "#FF9800" },
    { id: "beauty", name: "Beauty", icon: "💄", color: "#9C27B0" },
    { id: "appliances", name: "Appliances", icon: "🔌", color: "#009688" }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/shop?category=${categoryId}`);
  };

  const handleShopNow = () => {
    navigate("/shop");
  };

  return (
    <div className="page home-page">
      {/* Combined Hero + Categories Section */}
      <div className="combined-hero-section">
        {/* Left Side - Hero Content */}
        <div className="hero-content">
          <h1>Welcome to Our Online Store</h1>
          <p>Discover amazing products at great prices. Shop from thousands of items across all categories.</p>
          <button className="shop-now-btn" onClick={handleShopNow}>
            Start Shopping →
          </button>
          
          {/* Features */}
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🚚</span>
              <div>
                <h4>Free Shipping</h4>
                <p>On orders above ₹999</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💯</span>
              <div>
                <h4>Quality Products</h4>
                <p>100% genuine products</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🔄</span>
              <div>
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Categories Grid */}
        <div className="hero-categories">
          <h3>Shop by Category</h3>
          <div className="categories-grid">
            {categories.map((category) => (
              <button
                key={category.id}
                className="category-card"
                onClick={() => handleCategoryClick(category.id)}
                style={{ borderTopColor: category.color }}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;