
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const pool = require("./config/mysql");
const config = require("./config/env");

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    console.log("MongoDB connected successfully!");

    // Connect to MySQL
    try {
      const connection = await pool.getConnection();
      console.log("MySQL connected successfully!");
      connection.release();
    } catch (error) {
      console.error("MySQL connection failed:", error.message);
    }

    // Start Express server
    app.listen(config.port, () => {
      console.log(
        `Server running on http://localhost:${config.port}`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
