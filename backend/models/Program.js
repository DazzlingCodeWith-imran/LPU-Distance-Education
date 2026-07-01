const mongoose = require("mongoose");

const programSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    shortTitle: {
      type: String,
      required: true,
      // Example: MBA
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    type: {
      type: String,
      enum: ["UG", "PG", "Diploma", "Certificate"],
      required: true,
    },

    degreeName: {
      type: String,
      required: true,
      // Example: Master of Business Administration
    },

    description: {
      type: String,
      required: true,
    },

    duration: {
      type: String,
      required: true,
      // Example: 2 Years
    },

    fee: {
      type: Number,
      required: true,
      // Example: 16500
    },

    feeType: {
      type: String,
      default: "Semester",
      // Semester / Year / Total
    },

    specializations: {
      type: Number,
      default: 0,
    },

    eligibility: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    brochure: {
      type: String,
      default: "",
    },

    isPopular: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Program", programSchema);