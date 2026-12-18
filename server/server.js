
const express = require("express");
const logger = require("./middleware/logger");
const eventRoutes = require("./routes/eventRoutes");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const mongoSanitizer = require("./middleware/mongoSanitizer");
const connectDB = require("./config/db");
const config = require("./config/env");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// 1. Helmet – Security HTTP Headers
app.use(helmet());

// 2. CORS – Allow only trusted frontend origins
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

// 3. Rate Limiting – Restrict excessive API requests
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

// 6. Custom Request Logger
app.use(logger);

// Event API routes
app.use("/api/events", eventRoutes);

// Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Event Ticket Platform API is running!",
    environment: config.nodeEnv,
  });
});

// 7. Error Handler – Keep this last
app.use(errorHandler);

// Start Server only after MongoDB connects
const startServer = async () => {
  await connectDB();

  app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
  });
};

startServer();
