
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  addDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor
} = require("../controllers/doctorController");

const router = express.Router();

router.post("/", protect, addDoctor);
router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.put("/:id", protect, updateDoctor);
router.delete("/:id", protect, deleteDoctor);

module.exports = router;
