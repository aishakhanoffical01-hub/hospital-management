// Doctor ki extra details is model mein store hongi (User model se link hokar)
const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    specialization: { type: String, required: true },
    experience: { type: Number, default: 0 }, // years
    fee: { type: Number, required: true }, // consultation fee
    availability: [
      {
        day: String, // e.g. "Monday"
        startTime: String, // e.g. "10:00"
        endTime: String, // e.g. "17:00"
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
