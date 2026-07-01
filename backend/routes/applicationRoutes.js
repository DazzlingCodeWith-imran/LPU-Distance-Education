const express = require("express");

const router = express.Router();

const {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// Get All
router.get("/", getApplications);

// Get Single
router.get("/:id", getApplication);

// Create
router.post("/", createApplication);

// Update
router.put("/:id", updateApplication);

// Delete
router.delete("/:id", deleteApplication);

module.exports = router;