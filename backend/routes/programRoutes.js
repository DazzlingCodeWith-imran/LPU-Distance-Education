const express = require("express");
const router = express.Router();

const {
  getPrograms,
  getProgram,
  createProgram,
  updateProgram,
  deleteProgram,
} = require("../controllers/programController");

// Get All Programs
router.get("/", getPrograms);

// Get Single Program
router.get("/:slug", getProgram);

// Create Program
router.post("/", createProgram);

// Update Program
router.put("/:id", updateProgram);

// Delete Program
router.delete("/:id", deleteProgram);

module.exports = router;