const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const { getEvents, getEvent } = require("../controllers/eventController");

// @route   GET /api/events
// @desc    Get all events (optionally filtered by featured)
// @access  Public
router.get("/", getEvents);

// @route   GET /api/events/:id
// @desc    Get single event by ID
// @access  Public
router.get("/:id", getEvent);

module.exports = router;
