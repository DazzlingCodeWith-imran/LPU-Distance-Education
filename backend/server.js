const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/database");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

// Database Connection
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/programs", require("./routes/programRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/api/faqs", require("./routes/faqRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LPU Distance Education Backend is Running! 🚀",
  });
});

// Global Error Middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});