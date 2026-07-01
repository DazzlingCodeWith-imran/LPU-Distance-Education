const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
} = require("../controllers/adminController");

// Public Routes
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

// Protected Route
router.get("/profile", getAdminProfile);

module.exports = router;