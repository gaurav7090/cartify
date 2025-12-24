import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Categories({ onCategorySelect }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileSubCategory, setMobileSubCategory] = useState(null);
  
  const categories = [
  { id: "all", name: "All", icon: "🛒" },
  { 
    id: "mobiles", 
    name: "Mobiles", 
    icon: "📱",
    subCategories: [
      { id: "flagship", name: "Flagship" },
      { id: "premium-mid", name: "Premium Mid-Range" },
      { id: "mid-range", name: "Mid-Range" },
      { id: "budget", name: "Budget" }
    ]
  },
  { 
    id: "home", 
    name: "Home", 
    icon: "🏠",
    subCategories: [
      { id: "wall-decor", name: "Wall Decor" },
      { id: "table-decor", name: "Table Decor" },
      { id: "textiles", name: "Textiles" },
      { id: "plants", name: "Plants" },
      { id: "lighting", name: "Lighting" }
    ]
  },
  { id: "fashion", name: "Fashion", icon: "👕" },
  { id: "electronics", name: "Electronics", icon: "💻" },
  { id: "grocery", name: "Grocery", icon: "🛒" },
  { id: "beauty", name: "Beauty", icon: "💄" },
  { id: "appliances", name: "Appliances", icon: "🔌" }
];

 
  return (
    <div className="categories-section">
      <h2 className="categories-title">Shop by Category</h2>
      <div className="categories-container">
        {categories.map((category) => (
          <div key={category.id} className="category-wrapper">
            <button
              className={`category-btn ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </button>


            {/* ghghbnvmru */}

              {category.id === "home" && activeCategory === "home" && (
  <div className="home-subcategories">
    <p className="subcategory-title">Home Decor Types:</p>
    <div className="subcategory-buttons">
      {category.subCategories.map((subCat) => (
        <button
          key={subCat.id}
          className={`subcategory-btn ${
            homeSubCategory === subCat.id ? "active" : ""
          }`}
          onClick={() => handleHomeSubCategoryClick(subCat.id)}
        >
          {subCat.name}
        </button>
      ))}
    </div>
  </div>
)}




            {/* vmkghruiur */}



            {/* Mobile Subcategories Dropdown */}
            {category.id === "mobiles" && activeCategory === "mobiles" && (
              <div className="mobile-subcategories">
                <p className="subcategory-title">Filter by Price Range:</p>
                <div className="subcategory-buttons">
                  {category.subCategories.map((subCat) => (
                    <button
                      key={subCat.id}
                      className={`subcategory-btn ${
                        mobileSubCategory === subCat.id ? "active" : ""
                      }`}
                      onClick={() => handleMobileSubCategoryClick(subCat.id)}
                    >
                      {subCat.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;