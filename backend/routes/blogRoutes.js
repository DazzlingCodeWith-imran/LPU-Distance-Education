const express = require("express");
const router = express.Router();

const {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

// Get All Blogs
router.get("/", getBlogs);

// Get Single Blog
router.get("/:slug", getBlog);

// Create Blog
router.post("/", createBlog);

// Update Blog
router.put("/:id", updateBlog);

// Delete Blog
router.delete("/:id", deleteBlog);

module.exports = router;