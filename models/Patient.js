// Patient ki extra medical details is model mein store hongi
const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    age: { type: Number },
    gender: { type: String, enum: ["male", "female", "other"] },
    address: { type: String },
    medicalHistory: { type: String }, // pichli bimariyan ya allergies
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
