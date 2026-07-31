// Ye main file hai jahan se poora backend server start hota hai
require("dotenv").config();
require("dns").setServers(["8.8.8.8", "8.8.4.4"]); // .env file ki values load karo
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Routes import karo
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();

// Database se connect karo
connectDB();

// Middlewares
app.use(cors()); // frontend se requests allow karne ke liye
app.use(express.json()); // JSON body parse karne ke liye

// Test route — check karne ke liye ke server chal raha hai
app.get("/", (req, res) => {
  res.send("🏥 Hospital Management System API is running...");
});

// Saari routes yahan attach karo
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server chal raha hai http://localhost:${PORT} par`);
});

