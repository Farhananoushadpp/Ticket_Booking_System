const Booking = require("../models/Booking");
const Event = require("../models/Event");
const { validationResult } = require("express-validator");

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
exports.createBooking = async (req, res) => {
  // Input validation
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { eventId, name, email, numTickets, totalAmount } = req.body;

  try {
    // Find the event
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    // Check if there are enough available seats
    if (event.availableSeats < numTickets) {
      return res.status(400).json({
        error: `Only ${event.availableSeats} seats available`,
      });
    }

    // Create the booking
    const booking = await Booking.create({
      eventId,
      name,
      email,
      numTickets,
      totalAmount,
      status: "confirmed",
    });

    // Populate event details in the response
    const bookingWithEvent = await Booking.findById(booking._id).populate(
      "eventId"
    );

    res.status(201).json({
      _id: booking._id,
      ...bookingWithEvent.toObject(),
    });
  } catch (error) {
    console.error("Error creating booking:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ error: messages });
    }

    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Public
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("eventId");

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    console.error("Error fetching booking:", error);
    if (error.kind === "ObjectId") {
      return res.status(404).json({ error: "Booking not found" });
    }
    res.status(500).json({ error: "Server error" });
  }
};
