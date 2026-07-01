const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Programs",
        "Admission",
        "Career",
        "Education",
        "News",
        "University",
        "Scholarship"
      ],
    },

    excerpt: {
      type: String,
      required: true,
      maxlength: 250,
    },

    content: {
      type: String,
      required: true,
    },

    featuredImage: {
      type: String,
      default: "",
    },

    readTime: {
      type: Number,
      default: 5,
    },

    author: {
      type: String,
      default: "Admin",
    },

    tags: [
      {
        type: String,
      },
    ],

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    seoTitle: String,

    seoDescription: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Blog", blogSchema);