/* ============================================================
   server.js — SteelCore Backend (MongoDB version)
   ============================================================ */

require("dotenv").config();

const express       = require("express");
const cors          = require("cors");
const helmet        = require("helmet");
const rateLimit     = require("express-rate-limit");
const connectDB     = require("./config/db");
const contactRoutes = require("./routes/contact");

const app  = express();
const PORT = process.env.PORT || 5000;

/* ══════════════════════════════════════════════════════════
   CONNECT TO MONGODB FIRST
══════════════════════════════════════════════════════════ */
connectDB();

/* ══════════════════════════════════════════════════════════
   MIDDLEWARE
══════════════════════════════════════════════════════════ */

// Security headers
app.use(helmet());

// Parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

// Rate limiter — max 10 requests per 15 min per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again after 15 minutes.",
  },
});

app.use("/api/contact", limiter);

/* ══════════════════════════════════════════════════════════
   ROUTES
══════════════════════════════════════════════════════════ */

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "SteelCore API is running." });
});

// Contact routes
app.use("/api/contact", contactRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, message: "Internal server error." });
});

/* ══════════════════════════════════════════════════════════
   START SERVER
══════════════════════════════════════════════════════════ */
app.listen(PORT, () => {
  console.log(`🚀  Server running at http://localhost:${PORT}`);
  console.log(`📋  Environment: ${process.env.NODE_ENV}`);
});
