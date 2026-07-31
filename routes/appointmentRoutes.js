const express = require("express");
const router = express.Router();
const {
  bookAppointment,
  getMyAppointments,
  updateAppointment,
} = require("../controllers/appointmentController");
const { protect, allowRoles } = require("../middleware/authMiddleware");

// Sirf patient appointment book kar sakta hai
router.post("/", protect, allowRoles("patient"), bookAppointment);

// Koi bhi logged-in user apni appointments dekh sakta hai
router.get("/", protect, getMyAppointments);

// Doctor/admin appointment update kar sakte hain (status, prescription, bill)
router.put("/:id", protect, allowRoles("doctor", "admin"), updateAppointment);

module.exports = router;
