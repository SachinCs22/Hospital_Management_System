const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  addMapping,
  getMappings,
  getMappingsByPatient,
  deleteMapping
} = require("../controllers/mappingController");

const router = express.Router();

router.post("/", protect, addMapping);
router.get("/", getMappings);
router.get("/:patient_id", getMappingsByPatient);
router.delete("/:id", protect, deleteMapping);

module.exports = router;
