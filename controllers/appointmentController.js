// Appointment book karna, list dekhna, aur status update karna
const Appointment = require("../models/Appointment");

// Patient naya appointment book karega
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;
    const patientId = req.user.id; // logged-in patient ki id token se aati hai

    // Check karo ke us doctor ke pass usi date/time par pehle se appointment to nahi hai
    const conflict = await Appointment.findOne({ doctor: doctorId, date, time, status: { $ne: "cancelled" } });
    if (conflict) {
      return res.status(400).json({ message: "Ye time slot pehle se book hai. Doosra time chunein." });
    }

    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctorId,
      date,
      time,
    });

    res.status(201).json({ message: "Appointment book ho gayi!", appointment });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Logged-in user (patient ya doctor) ki apni appointments dikhao
const getMyAppointments = async (req, res) => {
  try {
    let appointments;
    if (req.user.role === "patient") {
      appointments = await Appointment.find({ patient: req.user.id }).populate({
        path: "doctor",
        populate: { path: "user", select: "name" },
      });
    } else if (req.user.role === "doctor") {
      // doctor ke liye pehle uski Doctor profile id nikalni hogi (simplified: doctorId query se)
      appointments = await Appointment.find({ doctor: req.query.doctorId }).populate("patient", "name");
    } else {
      appointments = await Appointment.find().populate("patient", "name");
    }
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Appointment status update karo (confirm/cancel/complete) + prescription/bill add karo
const updateAppointment = async (req, res) => {
  try {
    const { status, prescription, billAmount } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, prescription, billAmount },
      { new: true } // updated document wapas do
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment nahi mili." });
    }

    res.status(200).json({ message: "Appointment update ho gayi!", appointment });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { bookAppointment, getMyAppointments, updateAppointment };
