
require("dotenv").config();

const express = require("express");
const logger = require("./middleware/logger");
const eventRoutes = require("./routes/eventRoutes");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const mongoSanitizer = require("./middleware/mongoSanitizer");
const config = require("./config/env");
const errorHandler = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// 1. Helmet - Security HTTP Headers
app.use(helmet());

// 2. CORS - Allow only trusted frontend origins
const allowedOrigins = [
  "http://localhost:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 3. Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// 4. Parse JSON request bodies
app.use(express.json());

// 5. NoSQL Injection Sanitization
app.use(mongoSanitizer);

// 6. Booking API Routes
app.use("/api/bookings", bookingRoutes);

// 7. Custom Request Logger
app.use(logger);

// 8. Event API Routes
app.use("/api/events", eventRoutes);

// 9. Authentication API Routes
app.use("/api/auth", authRoutes);

// 10. Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Ticket Platform API is running!",
    environment: config.nodeEnv,
  });
});

// 11. Error Handler - Keep this last
app.use(errorHandler);

// Export Express app for testing
module.exports = app;
