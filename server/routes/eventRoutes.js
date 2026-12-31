
const express = require("express");
const mongoose = require("mongoose");
const Event = require("../models/Event");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// ========================================
// Validate MongoDB Event ID
// ========================================
const validateEventId = (id) => {
  return mongoose.isValidObjectId(id);
};

// ========================================
// Validate event data
// ========================================
const validateEvent = (data) => {
  const requiredFields = [
    "title",
    "description",
    "date",
    "location",
    "price",
    "totalTickets",
    "availableTickets",
    "category",
  ];

  for (const field of requiredFields) {
    if (
      data[field] === undefined ||
      data[field] === null ||
      data[field] === ""
    ) {
      return `${field} is required`;
    }
  }

  if (typeof data.price !== "number" || data.price < 0) {
    return "Price must be a non-negative number";
  }

  if (!Number.isInteger(data.totalTickets) || data.totalTickets < 1) {
    return "Total tickets must be a positive integer";
  }

  if (
    !Number.isInteger(data.availableTickets) ||
    data.availableTickets < 0
  ) {
    return "Available tickets must be a non-negative integer";
  }

  if (data.availableTickets > data.totalTickets) {
    return "Available tickets cannot exceed total tickets";
  }

  const allowedCategories = [
    "Technology",
    "Music",
    "Food",
    "Education",
  ];

  if (!allowedCategories.includes(data.category)) {
    return "Invalid event category";
  }

  return null;
};

// ========================================
// GET all events with pagination
// PUBLIC ROUTE
// ========================================
router.get("/", async (req, res, next) => {
  try {
    const page = Number(req.sanitizedQuery.page ?? 1);
    const limit = Number(req.sanitizedQuery.limit ?? 5);

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Page must be a positive integer and limit must be between 1 and 100",
      });
    }

    const skip = (page - 1) * limit;

    const events = await Event.find()
      .skip(skip)
      .limit(limit);

    const totalEvents = await Event.countDocuments();
    const totalPages = Math.ceil(totalEvents / limit);

    res.status(200).json({
      success: true,
      count: events.length,
      totalEvents,
      totalPages,
      currentPage: page,
      data: events,
    });
  } catch (error) {
    next(error);
  }
});

// ========================================
// GET a single event by ID
// PUBLIC ROUTE
// ========================================
router.get("/:id", async (req, res, next) => {
  try {
    if (!validateEventId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    next(error);
  }
});

// ========================================
// POST - Create a new event
// ADMIN ONLY
// ========================================
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  async (req, res, next) => {
    try {
      const validationError = validateEvent(req.body);

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const event = new Event(req.body);
      const savedEvent = await event.save();

      res.status(201).json({
        success: true,
        message: "Event created successfully!",
        data: savedEvent,
      });
    } catch (error) {
      next(error);
    }
  }
);

// ========================================
// PUT - Update an existing event
// ADMIN ONLY
// ========================================
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res, next) => {
    try {
      if (!validateEventId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID",
        });
      }

      const event = await Event.findById(req.params.id);

      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found",
        });
      }

      Object.assign(event, req.body);

      const validationError = validateEvent(event.toObject());

      if (validationError) {
        return res.status(400).json({
          success: false,
          message: validationError,
        });
      }

      const updatedEvent = await event.save();

      res.status(200).json({
        success: true,
        message: "Event updated successfully!",
        data: updatedEvent,
      });
    } catch (error) {
      next(error);
    }
  }
);

// ========================================
// DELETE - Delete an existing event
// ADMIN ONLY
// ========================================
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res, next) => {
    try {
      if (!validateEventId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid event ID",
        });
      }

      const deletedEvent = await Event.findByIdAndDelete(req.params.id);

      if (!deletedEvent) {
        return res.status(404).json({
          success: false,
          message: "Event not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Event deleted successfully!",
        data: deletedEvent,
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
