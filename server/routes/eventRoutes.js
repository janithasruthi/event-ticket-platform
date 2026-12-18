
const express = require("express");
const Event = require("../models/Event");

const router = express.Router();

// Validate event data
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

  // Check required fields
  for (const field of requiredFields) {
    if (
      data[field] === undefined ||
      data[field] === null ||
      data[field] === ""
    ) {
      return `${field} is required`;
    }
  }

  // Validate numeric fields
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

  // Validate event category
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

// GET all events with pagination
router.get("/", async (req, res, next) => {
  try {
    const page = Number(req.sanitizedQuery.page ?? 1);
    const limit = Number(req.sanitizedQuery.limit ?? 5);

    // Validate pagination inputs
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

// GET a single event by ID
router.get("/:id", async (req, res, next) => {
  try {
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

// POST - Create a new event
router.post("/", async (req, res, next) => {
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
});

// PUT - Update an existing event
router.put("/:id", async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Update only the fields provided
    Object.assign(event, req.body);

    // Validate the complete updated event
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
});
  
 
// DELETE - Delete an existing event
router.delete("/:id", async (req, res, next) => {
  try {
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
});

module.exports = router;
