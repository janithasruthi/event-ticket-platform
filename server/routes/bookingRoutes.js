
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Event = require("../models/Event");
const authMiddleware = require("../middleware/authMiddleware");

// POST /api/bookings
router.post("/", authMiddleware, async (req, res, next) => {
  try {
    const { event_id, quantity } = req.body;

    // Validate input
    if (!event_id || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: "Valid event ID and quantity are required",
      });
    }

    
if (!/^[0-9a-fA-F]{24}$/.test(event_id)) {
  return res.status(400).json({
    success: false,
    message: "Invalid event ID format",
  });
}

// Find event in MongoDB
const event = await Event.findById(event_id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check ticket availability
    if (event.availableTickets < quantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough tickets available",
      });
    }

    // Calculate total amount
    const total_amount = event.price * quantity;

    // Create booking in MySQL
    const bookingId = await Booking.create({
      user_id: req.user.id,
      event_id,
      quantity,
      total_amount,
    });

    // Reduce available tickets in MongoDB
    event.availableTickets -= quantity;
    await event.save();

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: {
        bookingId,
        event_id,
        quantity,
        total_amount,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/bookings/my
router.get("/my", authMiddleware, async (req, res, next) => {
  try {
    const bookings = await Booking.findByUserId(req.user.id);

    return res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
