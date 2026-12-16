const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
title: {
  type: String,
  required: true,
},
description: {
  type: String,
  required: true,
},
date: {
  type: Date,
  required: true,
},
location: {
  type: String,
  required: true,
},
price: {
  type: Number,
  required: true,
  min: 0,
  max: 100000,
},
totalTickets: {
  type: Number,
  required: true,
  min: 1,
  max: 10000,
},
availableTickets: {
  type: Number,
  required: true,
  min: 0,

  validate: {
    validator: function (value) {
      return value <= this.totalTickets;
    },
    message: "Available tickets cannot exceed total tickets.",
  },
},
category: {
  type: String,
  required: true,
  enum: ["Technology", "Music", "Food", "Education"],
},
image: {
  type: String,
  default: "",
},
metadata: {
  type: mongoose.Schema.Types.Mixed,
  default: {},
},}, {
  timestamps: true,
});
const Event = mongoose.model("Event", eventSchema);

module.exports = Event;