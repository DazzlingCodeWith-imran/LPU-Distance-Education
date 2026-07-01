const express = require("express");
const router = express.Router();

const {
  getFaqs,
  getFaq,
  createFaq,
  updateFaq,
  deleteFaq,
} = require("../controllers/faqController");

router.get("/", getFaqs);

router.get("/:id", getFaq);

router.post("/", createFaq);

router.put("/:id", updateFaq);

router.delete("/:id", deleteFaq);

module.exports = router;