
const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Event = require("../models/Event");
const authMiddleware = require("../middleware/authMiddleware");

// POST /api/bookings
router.post("/", authMiddleware, async (req, res, next) => {
  try {
    const { event_id, quantity } = req.body;

    // 1. Validate input
    if (
      !event_id ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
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

    // 2. Atomically reserve tickets in MongoDB
    const reservedEvent = await Event.findOneAndUpdate(
      {
        _id: event_id,
        availableTickets: { $gte: quantity },
      },
      {
        $inc: { availableTickets: -quantity },
      },
      {
        new: true,
      }
    );

    if (!reservedEvent) {
      const eventExists = await Event.exists({
        _id: event_id,
      });

      return res.status(eventExists ? 409 : 404).json({
        success: false,
        message: eventExists
          ? "Not enough tickets available"
          : "Event not found",
      });
    }

    // 3. Calculate amount using database price
    const total_amount = reservedEvent.price * quantity;

    // 4. Create MySQL booking receipt
    try {
      const bookingId = await Booking.create({
        user_id: req.user.id,
        event_id,
        quantity,
        total_amount,
      });

      return res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: {
          bookingId,
          event_id,
          quantity,
          total_amount,
          status: "confirmed",
        },
      });

    } catch (mysqlError) {
      // 5. Restore MongoDB stock if MySQL insertion fails
      try {
        const restoreResult = await Event.findOneAndUpdate(
          {
            _id: event_id,
            availableTickets: {
              $lte: reservedEvent.totalTickets - quantity,
            },
          },
          {
            $inc: { availableTickets: quantity },
          },
          {
            new: true,
          }
        );

        if (!restoreResult) {
          console.error(
            "CRITICAL: Ticket stock restoration did not update the event."
          );
        } else {
          console.log(
            "Ticket stock restored successfully:",
            restoreResult.availableTickets
          );
        }

      } catch (restoreError) {
        console.error(
          "CRITICAL: Ticket stock restoration failed:",
          restoreError
        );
      }

      throw mysqlError;
    }

  } catch (error) {
    next(error);
  }
});

// GET /api/bookings/my
// GET /api/bookings/my
router.get("/my", authMiddleware, async (req, res, next) => {
  try {
    // 1. Get bookings from MySQL
    const bookings = await Booking.findByUserId(req.user.id);

    // 2. Extract valid MongoDB ObjectIds
    const eventIds = bookings
      .map((booking) => booking.event_id)
      .filter((id) => /^[0-9a-fA-F]{24}$/.test(id));

    // 3. Fetch matching events from MongoDB
    const events = await Event.find({
      _id: { $in: eventIds },
    }).lean();

    // 4. Create event lookup map
    const eventMap = new Map(
      events.map((event) => [event._id.toString(), event])
    );

    // 5. Combine MySQL bookings and MongoDB events
    const enrichedBookings = bookings.map((booking) => ({
      ...booking,
      event: eventMap.get(booking.event_id) || null,
    }));

    return res.status(200).json({
      success: true,
      count: enrichedBookings.length,
      data: enrichedBookings,
    });

  } catch (error) {
    next(error);
  }
});
module.exports = router;
