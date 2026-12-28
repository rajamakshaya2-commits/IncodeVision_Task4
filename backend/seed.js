const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");

const products = [
  {
    name: "Wireless Headphones",
    description: "Comfortable wireless headphones with clear sound and deep bass.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    category: "Electronics",
    stock: 15
  },
  {
    name: "Smart Watch",
    description: "A stylish smartwatch to track your daily activities.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    category: "Electronics",
    stock: 12
  },
  {
    name: "Casual Backpack",
    description: "A lightweight backpack suitable for college and travel.",
    price: 999,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    category: "Accessories",
    stock: 20
  },
  {
    name: "Running Shoes",
    description: "Comfortable running shoes designed for everyday use.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    category: "Footwear",
    stock: 10
  },
  {
    name: "Classic Wrist Watch",
    description: "An elegant wristwatch for casual and formal occasions.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    category: "Accessories",
    stock: 8
  },
  {
    name: "Sunglasses",
    description: "Modern sunglasses with a stylish everyday design.",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    category: "Accessories",
    stock: 18
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log("Sample products added successfully!");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
    await mongoose.disconnect();
  }
};

seedProducts();