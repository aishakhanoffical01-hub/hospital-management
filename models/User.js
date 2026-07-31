// Har user (Admin, Doctor, Patient) is model se register/login karega
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // hashed password store hoga, plain text nahi
    role: {
      type: String,
      enum: ["admin", "doctor", "patient"], // sirf inhi 3 roles allowed
      default: "patient",
    },
    phone: { type: String },
  },
  { timestamps: true } // createdAt, updatedAt automatically add ho jayenge
);

module.exports = mongoose.model("User", userSchema);
