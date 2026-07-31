// Doctor profile create karna aur sab doctors ki list nikalna
const Doctor = require("../models/Doctor");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Admin ek hi form se naya doctor ka account + profile dono bana sakta hai
const addDoctorWithAccount = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, experience, fee } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Ye email pehle se register hai." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "doctor",
    });

    const doctor = await Doctor.create({
      user: user._id,
      specialization,
      experience,
      fee,
    });

    res.status(201).json({ message: "Doctor ka account aur profile ban gaya!", doctor });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Naya doctor profile add karo (sirf admin kar sakta hai)
const addDoctor = async (req, res) => {
  try {
    const { userId, specialization, experience, fee, availability } = req.body;

    const doctor = await Doctor.create({
      user: userId,
      specialization,
      experience,
      fee,
      availability,
    });

    res.status(201).json({ message: "Doctor add ho gaya!", doctor });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Sare doctors ki list lao (patient ko dikhane ke liye)
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("user", "name email phone");
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { addDoctor, getDoctors, addDoctorWithAccount };
