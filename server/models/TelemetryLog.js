const mongoose = require("mongoose");

const telemetryLogSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
  },

  temperature: {
    type: Number,
    required: true,
  },

  voltage: {
    type: Number,
    required: true,
  },

  current: {
    type: Number,
    required: true,
  },

  recordedAt: {
    type: Date,
    default: Date.now,
  },

}, {
  timestamps: true,
});

const TelemetryLog = mongoose.model(
  "TelemetryLog",
  telemetryLogSchema
);

module.exports = TelemetryLog;