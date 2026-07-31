const express = require("express");
const router = express.Router();
const { addDoctor, getDoctors, addDoctorWithAccount } = require("../controllers/doctorController");
const { protect, allowRoles } = require("../middleware/authMiddleware");

// Koi bhi login user doctors ki list dekh sakta hai
router.get("/", protect, getDoctors);

// Sirf admin naya doctor add kar sakta hai (agar user pehle se bana hua ho)
router.post("/", protect, allowRoles("admin"), addDoctor);

// Sirf admin: ek hi form se doctor ka account + profile dono bana sakta hai
router.post("/create-with-account", protect, allowRoles("admin"), addDoctorWithAccount);

module.exports = router;
