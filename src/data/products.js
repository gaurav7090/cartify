import headphones from "../assets/images/headphones.jpg";
import watch from "../assets/images/watch.jpg";
import speaker from "../assets/images/speaker.jpg";

const products = [
  // ================== EXISTING PRODUCTS ==================

// Add these new home decor products to your existing products array

  // ... existing products (mobiles, electronics, etc.)
  
  // ================== HOME DECOR ITEMS ==================
  {
    id: 201,
    name: "Decorative Wall Mirror",
    price: 3499,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=400&fit=crop",
    description: "A stylish mirror that not only lets you check your look but also reflects light to make a room feel larger and brighter.",
    features: ["Various shapes (round, rectangular, sunburst)", "Frame materials (wood, metal, rattan)", "Light reflecting", "Space enhancing"],
    rating: 4.7,
    category: "Home",
    tags: ["mirror", "wall-decor", "home-decor", "interior"],
    subCategory: "Wall Decor"
  },
  {
    id: 202,
    name: "Tabletop Vase Set",
    price: 1299,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=300&h=400&fit=crop",
    description: "Elegant vases designed to sit on coffee tables, shelves, or consoles. Can hold fresh flowers or stand alone as sculptural pieces.",
    features: ["Glass, ceramic, or metallic finishes", "Set of 3 vases", "Sculptural design", "Versatile placement"],
    rating: 4.5,
    category: "Home",
    tags: ["vase", "table-decor", "flowers", "ceramic"],
    subCategory: "Table Decor"
  },
  {
    id: 203,
    name: "Scented Candle Collection",
    price: 899,
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=300&h=400&fit=crop",
    description: "Candles infused with fragrances like vanilla, lavender, or sandalwood that add pleasant aroma and cozy ambience to your space.",
    features: ["Vanilla, lavender, sandalwood scents", "Decorative jars", "Long burn time", "Mood lighting"],
    rating: 4.8,
    category: "Home",
    tags: ["candle", "scented", "aroma", "ambience"],
    subCategory: "Fragrance"
  },
  {
    id: 204,
    name: "Luxury Throw Pillows",
    price: 599,
    image: "https://images.unsplash.com/photo-1579656592043-12de5d2ec7c6?w=300&h=400&fit=crop",
    description: "Set of soft cushions that add comfort and style to sofas, chairs, or beds. Available in various colors, patterns, and textures.",
    features: ["Velvet, cotton, embroidered textures", "Set of 4 pillows", "Machine washable", "Variety of patterns"],
    rating: 4.6,
    category: "Home",
    tags: ["pillow", "cushion", "sofa-decor", "textile"],
    subCategory: "Textiles"
  },
  {
    id: 205,
    name: "Indoor Plant Set with Pots",
    price: 1999,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=400&fit=crop",
    description: "Greenery like snake plants, peace lilies, or succulents in stylish pots adds life and freshness to any room.",
    features: ["Snake plant, peace lily, succulents", "Stylish ceramic pots", "Air purifying", "Low maintenance"],
    rating: 4.7,
    category: "Home",
    tags: ["plants", "indoor-garden", "air-purifying", "ceramic-pots"],
    subCategory: "Plants"
  },
  {
    id: 206,
    name: "Modern Wall Art Set",
    price: 2499,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
    description: "Contemporary artwork prints for your walls. Set of 3 coordinating pieces that create a gallery wall effect.",
    features: ["Set of 3 art prints", "Modern abstract design", "Frame included", "Easy to hang"],
    rating: 4.4,
    category: "Home",
    tags: ["wall-art", "prints", "gallery-wall", "modern"],
    subCategory: "Wall Decor"
  },
  {
    id: 207,
    name: "Decorative Books & Bookends",
    price: 1499,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    description: "Stylish books with decorative covers and elegant bookends to organize and beautify your shelves.",
    features: ["Decorative book set", "Marble bookends", "Shelf organization", "Aesthetic appeal"],
    rating: 4.3,
    category: "Home",
    tags: ["books", "bookends", "shelf-decor", "organization"],
    subCategory: "Shelf Decor"
  },
  {
    id: 208,
    name: "Cozy Blanket",
    price: 1799,
    image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=300&h=400&fit=crop",
    description: "Soft, warm blanket perfect for chilly evenings. Adds texture and comfort to your living room or bedroom.",
    features: ["Premium soft material", "Oversized (60x80 inches)", "Machine washable", "Multiple color options"],
    rating: 4.8,
    category: "Home",
    tags: ["blanket", "throw", "cozy", "textile"],
    subCategory: "Textiles"
  },
  {
    id: 209,
    name: "Decorative Trays",
    price: 999,
    image: "https://images.unsplash.com/photo-1591343395082-e120aa5d3e3e?w=300&h=400&fit=crop",
    description: "Stylish trays for organizing and displaying items on coffee tables, consoles, or vanities.",
    features: ["Wood, marble, or rattan", "Multi-functional", "Catch-all organizer", "Decorative handles"],
    rating: 4.5,
    category: "Home",
    tags: ["tray", "organizer", "table-decor", "multi-use"],
    subCategory: "Table Decor"
  },
  {
    id: 210,
    name: "String Lights",
    price: 699,
    image: "https://images.unsplash.com/photo-1513519245088-0e129d3c9c0a?w=300&h=400&fit=crop",
    description: "Warm white LED string lights perfect for creating a cozy, magical atmosphere in any room.",
    features: ["Warm white LEDs", "20 feet length", "Waterproof", "Multiple lighting modes"],
    rating: 4.7,
    category: "Home",
    tags: ["lights", "string-lights", "ambience", "led"],
    subCategory: "Lighting"
  },



  ////////////////////////////////////////////////////////////////////////
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    image: headphones,
    description: "Premium wireless headphones with noise cancellation.",
    features: ["Noise Cancellation", "30hrs Battery"],
    rating: 4.5,
    category: "Electronics",
    tags: ["audio", "electronics", "headphones"]
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2999,
    image: watch,
    description: "Advanced smartwatch with health monitoring.",
    features: ["Heart Rate", "GPS"],
    rating: 4.3,
    category: "Electronics",
    tags: ["wearable", "electronics", "watch"]
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 1499,
    image: speaker,
    description: "Portable Bluetooth speaker with 360° sound.",
    features: ["360° Sound", "Waterproof"],
    rating: 4.7,
    category: "Electronics",
    tags: ["audio", "electronics", "speaker"]
  },
  
  // ================== FLAGSHIP PHONES ==================
  {
    id: 101,
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=400&fit=crop",
    description: "Premium flagship with 200MP camera and S-Pen support.",
    features: ["6.8\" QHD+ AMOLED", "Snapdragon 8 Gen 3", "200MP Camera", "5000mAh Battery"],
    rating: 4.8,
    category: "Mobiles",
    tags: ["samsung", "flagship", "premium", "android"],
    subCategory: "Flagship"
  },
  {
    id: 102,
    name: "Apple iPhone 15 Pro",
    price: 134900,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=400&fit=crop",
    description: "Apple's premium iPhone with titanium design and A17 Pro chip.",
    features: ["6.1\" Super Retina XDR", "A17 Pro Chip", "48MP Camera", "iOS 17"],
    rating: 4.9,
    category: "Mobiles",
    tags: ["apple", "iphone", "premium", "ios"],
    subCategory: "Flagship"
  },
  {
    id: 103,
    name: "Google Pixel 8 Pro",
    price: 106999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=400&fit=crop",
    description: "Google's AI-powered flagship with advanced camera features.",
    features: ["6.7\" LTPO OLED", "Google Tensor G3", "50MP Triple Camera", "5050mAh Battery"],
    rating: 4.7,
    category: "Mobiles",
    tags: ["google", "pixel", "android", "ai-camera"],
    subCategory: "Flagship"
  },
  {
    id: 104,
    name: "OnePlus 12",
    price: 64999,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "OnePlus flagship with Hasselblad camera and 100W fast charging.",
    features: ["6.82\" AMOLED", "Snapdragon 8 Gen 3", "Hasselblad Camera", "100W Charging"],
    rating: 4.6,
    category: "Mobiles",
    tags: ["oneplus", "flagship", "fast-charging", "android"],
    subCategory: "Flagship"
  },
  {
    id: 105,
    name: "Xiaomi 14",
    price: 69999,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=400&fit=crop",
    description: "Xiaomi flagship with Leica camera partnership and compact design.",
    features: ["6.36\" AMOLED", "Snapdragon 8 Gen 3", "Leica Camera", "90W Fast Charge"],
    rating: 4.5,
    category: "Mobiles",
    tags: ["xiaomi", "leica", "compact", "android"],
    subCategory: "Flagship"
  },
  
  // ================== PREMIUM MID-RANGE ==================
  {
    id: 106,
    name: "Samsung Galaxy S23 FE",
    price: 39999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=400&fit=crop",
    description: "Fan Edition with flagship features at affordable price.",
    features: ["6.4\" AMOLED", "Exynos 2200", "50MP Camera", "4500mAh"],
    rating: 4.4,
    category: "Mobiles",
    tags: ["samsung", "mid-range", "fan-edition", "android"],
    subCategory: "Premium Mid-Range"
  },
  {
    id: 107,
    name: "Google Pixel 7a",
    price: 43999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=400&fit=crop",
    description: "Affordable Pixel with flagship camera experience.",
    features: ["6.1\" OLED", "Tensor G2", "64MP Camera", "4385mAh"],
    rating: 4.5,
    category: "Mobiles",
    tags: ["google", "pixel", "camera", "android"],
    subCategory: "Premium Mid-Range"
  },
  {
    id: 108,
    name: "Nothing Phone (2)",
    price: 44999,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=400&fit=crop",
    description: "Unique design with Glyph Interface and clean Nothing OS.",
    features: ["6.7\" AMOLED", "Snapdragon 8+ Gen 1", "Dual 50MP Camera", "4700mAh"],
    rating: 4.4,
    category: "Mobiles",
    tags: ["nothing", "transparent", "glyph", "android"],
    subCategory: "Premium Mid-Range"
  },
  {
    id: 109,
    name: "iPhone 14",
    price: 59999,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=400&fit=crop",
    description: "Last year's iPhone with excellent performance.",
    features: ["6.1\" OLED", "A15 Bionic", "Dual 12MP Camera", "iOS"],
    rating: 4.6,
    category: "Mobiles",
    tags: ["apple", "iphone", "previous-gen", "ios"],
    subCategory: "Premium Mid-Range"
  },
  {
    id: 110,
    name: "Motorola Edge 40 Pro",
    price: 69999,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "Motorola flagship with 165Hz display and 125W charging.",
    features: ["6.67\" pOLED 165Hz", "Snapdragon 8 Gen 2", "Triple Camera", "125W Charging"],
    rating: 4.3,
    category: "Mobiles",
    tags: ["motorola", "edge", "fast-charging", "android"],
    subCategory: "Premium Mid-Range"
  },
  
  // ================== MID-RANGE PHONES ==================
  {
    id: 111,
    name: "Samsung Galaxy A54",
    price: 34999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=400&fit=crop",
    description: "Popular mid-ranger with excellent display and camera.",
    features: ["6.4\" AMOLED", "Exynos 1380", "Triple Camera", "5000mAh"],
    rating: 4.3,
    category: "Mobiles",
    tags: ["samsung", "galaxy-a", "mid-range", "android"],
    subCategory: "Mid-Range"
  },
  {
    id: 112,
    name: "OnePlus Nord CE 3",
    price: 26999,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "Core Edition with balanced features and fast charging.",
    features: ["6.7\" AMOLED", "Snapdragon 782G", "Triple Camera", "80W Charging"],
    rating: 4.2,
    category: "Mobiles",
    tags: ["oneplus", "nord", "fast-charging", "android"],
    subCategory: "Mid-Range"
  },
  {
    id: 113,
    name: "Realme GT 5 Pro",
    price: 52999,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=400&fit=crop",
    description: "Realme flagship killer with 144Hz display.",
    features: ["6.78\" AMOLED 144Hz", "Snapdragon 8 Gen 3", "Triple Camera", "5400mAh"],
    rating: 4.4,
    category: "Mobiles",
    tags: ["realme", "gt", "gaming", "android"],
    subCategory: "Mid-Range"
  },
  {
    id: 114,
    name: "Vivo V29",
    price: 32999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=400&fit=crop",
    description: "Vivo's camera-focused phone with excellent selfies.",
    features: ["6.78\" AMOLED", "Snapdragon 778G", "Dual Camera", "4600mAh"],
    rating: 4.1,
    category: "Mobiles",
    tags: ["vivo", "camera", "selfie", "android"],
    subCategory: "Mid-Range"
  },
  {
    id: 115,
    name: "Oppo Reno 11",
    price: 29999,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "Oppo's stylish phone with portrait photography focus.",
    features: ["6.7\" AMOLED", "Dimensity 7050", "Triple Camera", "5000mAh"],
    rating: 4.0,
    category: "Mobiles",
    tags: ["oppo", "reno", "portrait", "android"],
    subCategory: "Mid-Range"
  },
  
  // ================== BUDGET PHONES ==================
  {
    id: 116,
    name: "Redmi Note 13 Pro",
    price: 25999,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=400&fit=crop",
    description: "Budget phone with 200MP camera and AMOLED display.",
    features: ["6.67\" AMOLED", "Snapdragon 7s Gen 2", "200MP Camera", "5100mAh"],
    rating: 4.3,
    category: "Mobiles",
    tags: ["redmi", "note", "budget", "android"],
    subCategory: "Budget"
  },
  {
    id: 117,
    name: "Moto G54",
    price: 15999,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "Motorola's budget offering with clean Android experience.",
    features: ["6.5\" LCD 120Hz", "Dimensity 7020", "50MP Camera", "6000mAh"],
    rating: 4.2,
    category: "Mobiles",
    tags: ["motorola", "budget", "stock-android", "android"],
    subCategory: "Budget"
  },
  {
    id: 118,
    name: "Nokia G42",
    price: 12999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=400&fit=crop",
    description: "Nokia's durable phone with repairable design.",
    features: ["6.56\" LCD 90Hz", "Snapdragon 480+", "50MP Camera", "5000mAh"],
    rating: 4.0,
    category: "Mobiles",
    tags: ["nokia", "durable", "repairable", "android"],
    subCategory: "Budget"
  },
  {
    id: 119,
    name: "Infinix Zero 30",
    price: 21999,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=400&fit=crop",
    description: "Infinix phone with 50MP front camera for selfie lovers.",
    features: ["6.78\" AMOLED", "Dimensity 8020", "Dual 50MP Camera", "5000mAh"],
    rating: 4.1,
    category: "Mobiles",
    tags: ["infinix", "selfie", "budget", "android"],
    subCategory: "Budget"
  },
  {
    id: 120,
    name: "Tecno Spark 20",
    price: 10499,
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=300&h=400&fit=crop",
    description: "Ultra-budget phone with large display and good battery.",
    features: ["6.6\" LCD", "Helio G85", "50MP Camera", "5000mAh"],
    rating: 3.9,
    category: "Mobiles",
    tags: ["tecno", "ultra-budget", "entry-level", "android"],
    subCategory: "Budget"
  }
];

export default products;