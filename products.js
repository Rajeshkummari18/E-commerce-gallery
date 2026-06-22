const products = [
  {
    id: 1,
    name: "AuraSound Max Wireless Headphones",
    brand: "AuraSound",
    category: "Electronics",
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviewsCount: 124,
    description: "Premium active noise-cancelling wireless over-ear headphones with studio-quality high-fidelity audio.",
    longDescription: "Experience your music like never before. The AuraSound Max features custom-designed dynamic drivers that deliver rich, high-fidelity sound. Industry-leading Active Noise Cancellation (ANC) blocks out external noise, while Transparency Mode lets you hear the world around you. Designed with memory foam ear cushions and an ergonomic headband for all-day comfort.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: true,
    stockCount: 15,
    features: [
      "Hybrid Active Noise Cancellation (ANC)",
      "Up to 40 Hours of Battery Life",
      "Spatial Audio with Dynamic Head Tracking",
      "Ultra-soft Memory Foam Earcups"
    ],
    specs: {
      "Driver Size": "40mm Dynamic",
      "Frequency Response": "10Hz - 22kHz",
      "Connectivity": "Bluetooth 5.2, USB-C",
      "Weight": "285g",
      "Warranty": "2 Years"
    },
    colors: [
      { name: "Matte Black", hex: "#1a1a1a" },
      { name: "Silver Grey", hex: "#b5b5b5" },
      { name: "Navy Blue", hex: "#1e2d42" }
    ],
    sizes: null
  },
  {
    id: 2,
    name: "Chronos Smartwatch v2",
    brand: "Chronos",
    category: "Wearables",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.5,
    reviewsCount: 88,
    description: "Sleek health and fitness smartwatch with always-on AMOLED display and 7-day battery life.",
    longDescription: "The Chronos Smartwatch v2 blends modern design with advanced health analytics. Track your heart rate, sleep quality, blood oxygen, and activity levels. With 20+ sports modes, built-in GPS, and smart notifications, it keeps you connected and motivated. The durable aluminum casing and scratch-resistant AMOLED screen make it perfect for any lifestyle.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: true,
    stockCount: 8,
    features: [
      "1.4\" Always-on AMOLED Display",
      "Real-time ECG and Blood Oxygen tracking",
      "Built-in GPS & GLONASS",
      "5ATM Water Resistance"
    ],
    specs: {
      "Battery Life": "Up to 7 Days",
      "Casing Material": "Aerospace-grade Aluminum",
      "Compatibility": "iOS & Android",
      "Sensor Types": "Optical Heart, Accelerometer, Gyro",
      "Warranty": "1 Year"
    },
    colors: [
      { name: "Alabaster White", hex: "#f5f5f5" },
      { name: "Space Grey", hex: "#3e3e3e" },
      { name: "Rose Gold", hex: "#e0a899" }
    ],
    sizes: ["Small (40mm)", "Large (44mm)"]
  },
  {
    id: 3,
    name: "Nomad Leather Backpack",
    brand: "Nomad Co.",
    category: "Accessories",
    price: 149.99,
    originalPrice: 149.99,
    rating: 4.7,
    reviewsCount: 204,
    description: "Handcrafted full-grain leather backpack designed for modern commuters and daily travel.",
    longDescription: "Carry your essentials in style. Crafted from water-resistant full-grain leather, the Nomad Backpack features a padded 15.6-inch laptop compartment, quick-access exterior pockets, and secret security pockets for valuables. Padded breathable mesh back pads and ergonomic shoulder straps offer ultimate comfort on the go.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: true,
    stockCount: 24,
    features: [
      "100% Genuine Full-grain Leather",
      "Padded Laptop Compartment (up to 16\")",
      "Luggage Strap for Seamless Travel",
      "YKK Weatherproof Zippers"
    ],
    specs: {
      "Capacity": "22 Liters",
      "Dimensions": "18\" x 12\" x 6\"",
      "Laptop Pocket": "Fits up to 16-inch laptops",
      "Hardware": "Solid Brass Buckles",
      "Warranty": "Lifetime Warranty"
    },
    colors: [
      { name: "Vintage Tan", hex: "#8c5638" },
      { name: "Dark Walnut", hex: "#4d2e1c" },
      { name: "Classic Onyx", hex: "#1f1f1f" }
    ],
    sizes: null
  },
  {
    id: 4,
    name: "Keystone Mechanical Keyboard",
    brand: "Keystone",
    category: "Electronics",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.9,
    reviewsCount: 312,
    description: "Compact 75% mechanical gaming keyboard with hot-swappable tactile linear switches and RGB backlighting.",
    longDescription: "Engineered for typists and gamers alike, the Keystone keyboard offers a satisfying acoustic experience and tactile response. Featuring premium hot-swappable Gateron Brown switches, double-shot PBT keycaps, and a CNC aluminum frame. With full per-key RGB backlighting customize your desk aesthetic effortlessly.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: true,
    stockCount: 12,
    features: [
      "Hot-Swappable 5-pin Switch Sockets",
      "Double-shot PBT Cherry Profile Keycaps",
      "Per-key Programmable RGB Backlighting",
      "Sound-dampening Silicone Layer"
    ],
    specs: {
      "Form Factor": "75% Layout (84 Keys)",
      "Frame Material": "CNC-machined Aluminum",
      "Switch Type": "Gateron Brown (Tactile)",
      "Connection": "Wired USB-C, 2.4G Wireless, BT 5.0",
      "Warranty": "2 Years"
    },
    colors: [
      { name: "Chalk Board (Dark)", hex: "#2e3440" },
      { name: "Retro Cream (Light)", hex: "#eceff4" }
    ],
    sizes: ["Gateron Brown (Tactile)", "Gateron Red (Linear)", "Gateron Blue (Clicky)"]
  },
  {
    id: 5,
    name: "HydroFlask Premium Water Bottle",
    brand: "HydroFlask",
    category: "Fitness",
    price: 45.00,
    originalPrice: 45.00,
    rating: 4.4,
    reviewsCount: 420,
    description: "Double-wall vacuum insulated stainless steel water bottle, keeping drinks cold for 24 hours.",
    longDescription: "The absolute standard for active hydration. The HydroFlask Premium utilizes TempShield insulation to eliminate condensation and keep cold drinks ice-cold for up to 24 hours, and hot drinks piping hot for 12 hours. Made of pro-grade 18/8 stainless steel to ensure pure taste and no flavor transfer.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: true,
    stockCount: 50,
    features: [
      "TempShield™ Double-Wall Insulation",
      "Durable 18/8 Pro-Grade Stainless Steel",
      "BPA-Free and Phthalate-Free",
      "Color Last™ Powder Coat Finish"
    ],
    specs: {
      "Volume": "32 oz (946 ml)",
      "Mouth Diameter": "2.26 inches",
      "Height": "9.4 inches",
      "Keep Cold": "Up to 24 Hours",
      "Keep Hot": "Up to 12 Hours"
    },
    colors: [
      { name: "Cobalt Blue", hex: "#1f4a9c" },
      { name: "Stone Grey", hex: "#7a7a7a" },
      { name: "Pacific Mint", hex: "#7fffd4" }
    ],
    sizes: ["24 oz", "32 oz", "40 oz"]
  },
  {
    id: 6,
    name: "Lumina Smart Desk Lamp",
    brand: "Lumina",
    category: "Home",
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.6,
    reviewsCount: 145,
    description: "Intelligent LED desk lamp with auto-dimming, color temperature tuning, and integrated Qi wireless charger.",
    longDescription: "Light up your workspace smart. Lumina Desk Lamp features intelligent ambient light sensors that automatically adjust the brightness according to the room's conditions. Cycle between 5 color temperatures and infinite dimming levels via sleek capacitive touch controls. Includes a high-speed Qi wireless charging base and USB charging port.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=600&q=80"
    ],
    inStock: false,
    stockCount: 0,
    features: [
      "Integrated 10W Qi Wireless Fast Charger",
      "Auto-Brightness Ambient Light Sensor",
      "5 Adjustable Color Temperatures (2700K - 6500K)",
      "Multi-angle Foldable Construction"
    ],
    specs: {
      "Max Brightness": "800 Lumens",
      "Power Consumption": "12W",
      "LED Lifetime": "50,000 Hours",
      "USB Output": "5V/2.1A",
      "Warranty": "3 Years"
    },
    colors: [
      { name: "Satin White", hex: "#ffffff" },
      { name: "Anodized Black", hex: "#222222" }
    ],
    sizes: null
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
