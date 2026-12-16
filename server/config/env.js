
const dotenv = require("dotenv");

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",

  // MongoDB connection URL
  mongoUri:
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/venzo_events_mongo",
};

module.exports = config;
