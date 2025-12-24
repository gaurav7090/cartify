import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Categories from "../components/Categories";

function Shop({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Debug - log all products and their categories
  useEffect(() => {
    console.log("=== DEBUG PRODUCTS ===");
    console.log("Total products:", products.length);
    
    // Log all mobile phones
    const mobiles = products.filter(p => p.category === "Mobiles");
    console.log("Mobile phones:", mobiles.length);
    mobiles.forEach(m => {
      console.log(`- ${m.name}: category="${m.category}", subCategory="${m.subCategory}"`);
    });
    
    // Log all home items
    const homeItems = products.filter(p => p.category === "Home");
    console.log("Home items:", homeItems.length);
    homeItems.forEach(h => {
      console.log(`- ${h.name}: category="${h.category}", subCategory="${h.subCategory}"`);
    });
  }, []);

  // SIMPLE AND WORKING FILTER LOGIC
  const filteredProducts = products.filter((product) => {
    // If "all" is selected, only check search
    if (selectedCategory === "all") {
      if (searchQuery === "") return true;
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features?.some(f => f.toLowerCase().includes(query))
      );
    }

    // Check if product matches the selected category/subcategory
    let matchesCategory = false;
    
    // Check 1: Main category (case insensitive)
    if (product.category.toLowerCase() === selectedCategory.toLowerCase()) {
      matchesCategory = true;
    }
    // Check 2: Subcategory (exact match)
    else if (product.subCategory === selectedCategory) {
      matchesCategory = true;
    }
    // Check 3: Tags
    else if (product.tags?.includes(selectedCategory)) {
      matchesCategory = true;
    }
    // Check 4: Mobile subcategories
    else if (selectedCategory === "flagship" && product.subCategory === "Flagship") {
      matchesCategory = true;
    }
    else if (selectedCategory === "premium-mid" && product.subCategory === "Premium Mid-Range") {
      matchesCategory = true;
    }
    else if (selectedCategory === "mid-range" && product.subCategory === "Mid-Range") {
      matchesCategory = true;
    }
    else if (selectedCategory === "budget" && product.subCategory === "Budget") {
      matchesCategory = true;
    }
    // Check 5: Home subcategories
    else if (selectedCategory === "plants" && product.subCategory === "Plants") {
      matchesCategory = true;
    }
    else if (selectedCategory === "wall-decor" && product.subCategory === "Wall Decor") {
      matchesCategory = true;
    }
    else if (selectedCategory === "table-decor" && product.subCategory === "Table Decor") {
      matchesCategory = true;
    }
    else if (selectedCategory === "textiles" && product.subCategory === "Textiles") {
      matchesCategory = true;
    }
    else if (selectedCategory === "lighting" && product.subCategory === "Lighting") {
      matchesCategory = true;
    }
    else if (selectedCategory === "fragrance" && product.subCategory === "Fragrance") {
      matchesCategory = true;
    }

    // If no category match, return false
    if (!matchesCategory) return false;

    // Check search query
    if (searchQuery !== "") {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features?.some(f => f.toLowerCase().includes(query))
      );
    }

    return true;
  });

  const handleCategorySelect = (categoryId) => {
    console.log("Category selected in Shop:", categoryId);
    setSelectedCategory(categoryId);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // Get category name for display
  const getCategoryName = () => {
    if (selectedCategory === "all") return "All Products";
    
    const categoryMap = {
      // Main categories
      mobiles: "📱 Mobile Phones",
      fashion: "👕 Fashion & Clothing", 
      electronics: "💻 Electronics",
      home: "🏠 Home & Decor",
      grocery: "🛒 Groceries",
      beauty: "💄 Beauty Products",
      appliances: "🔌 Home Appliances",
      
      // Mobile subcategories
      flagship: "🏆 Flagship Mobiles",
      "premium-mid": "⭐ Premium Mid-Range",
      "mid-range": "📱 Mid-Range Mobiles",
      budget: "💰 Budget Mobiles",
      
      // Home subcategories  
      "wall-decor": "🖼️ Wall Decor",
      "table-decor": "🏺 Table Decor",
      textiles: "🧵 Home Textiles",
      plants: "🌿 Indoor Plants",
      lighting: "💡 Home Lighting",
      fragrance: "🕯️ Scented Candles"
    };
    
    return categoryMap[selectedCategory] || selectedCategory;
  };

  return (
    <div className="page shop-page">
      {/* Debug info (visible only in console) */}
      
      {/* Categories Section */}
      <Categories onCategorySelect={handleCategorySelect} />
      
      {/* Search Bar */}
      <div className="search-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>
        <div className="filter-info">
          <h2>{getCategoryName()}</h2>
          <div className="filter-controls">
            <span className="product-count">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </span>
            {selectedCategory !== "all" && (
              <button 
                className="clear-filter-btn"
                onClick={() => setSelectedCategory("all")}
              >
                ✕ Clear Filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <h3>🚫 No products found</h3>
          <p>
            {searchQuery ? `No results for "${searchQuery}"` : "No products in this category"}
          </p>
          <button 
            className="clear-filters-btn"
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
          >
            🔄 Show All Products
          </button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {filteredProducts.map((item) => (
              <Link 
                to={`/product/${item.id}`} 
                key={item.id}
                className="product-link"
              >
                <ProductCard
                  product={item}
                  addToCart={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addToCart(item);
                    alert(`✅ ${item.name} added to cart!`);
                  }}
                />
              </Link>
            ))}
          </div>
          
          <div className="pagination-info">
            <p>Showing {filteredProducts.length} of {products.length} total products</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Shop;