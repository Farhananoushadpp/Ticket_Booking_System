const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const {
  createBooking,
  getBooking,
} = require("../controllers/bookingController");

// Input validation rules
const bookingValidation = [
  check("eventId", "Event ID is required").not().isEmpty(),
  check("name", "Name is required").not().isEmpty(),
  check("email", "Please include a valid email").isEmail(),
  check("numTickets", "Number of tickets is required").isInt({ min: 1 }),
  check("totalAmount", "Total amount is required").isFloat({ min: 0 }),
];

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Public
router.post("/", bookingValidation, createBooking);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Public
router.get("/:id", getBooking);

module.exports = router;
