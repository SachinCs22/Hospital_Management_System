const Mapping = require("../Models/mapping");

const addMapping = async (req, res) => {
  try {
    const { patient, doctor } = req.body;
    const mapping = await Mapping.create({ patient, doctor });
    res.json(mapping);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMappings = async (req, res) => {
  try {
    const mappings = await Mapping.find().populate("patient doctor");
    res.json(mappings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMappingsByPatient = async (req, res) => {
  try {
    const mappings = await Mapping.find({ patient: req.params.patient_id }).populate("doctor");
    res.json(mappings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMapping = async (req, res) => {
  try {
    const mapping = await Mapping.findById(req.params.id);
    if (!mapping) return res.status(404).json({ message: "Mapping not found" });

    await mapping.deleteOne();
    res.json({ message: "Mapping deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addMapping, getMappings, getMappingsByPatient, deleteMapping };
