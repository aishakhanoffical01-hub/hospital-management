// Ye file MongoDB se connection banati hai
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // agar connection nahi bana to server band kar do
  }
};

module.exports = connectDB;
