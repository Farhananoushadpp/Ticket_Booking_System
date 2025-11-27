const Event = require("../models/Event");
const { validationResult } = require("express-validator");

// @desc    Get all events
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const { featured } = req.query;
    let query = {};

    if (featured === "true") {
      query = { featured: true };
    }

    let events = await Event.find(query).sort({ createdAt: -1 });

    // Add a numeric ID to each event for frontend compatibility
    events = events.map((event, index) => ({
      ...event.toObject(),
      numericId: index + 1, // 1-based index for better readability
    }));

    res.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res) => {
  try {
    const eventId = req.params.id;

    // Basic validation
    if (!eventId || typeof eventId !== "string" || eventId.trim() === "") {
      return res.status(400).json({ error: "Event ID is required" });
    }

    let event;

    // Check if the ID is numeric (like '1', '2', etc.)
    if (/^\d+$/.test(eventId)) {
      // Get all events and find by index (for numeric IDs)
      const events = await Event.find().sort("_id");
      const index = parseInt(eventId, 10) - 1; // Convert to 0-based index

      if (index >= 0 && index < events.length) {
        event = events[index];
      } else {
        return res.status(404).json({ error: "Event not found" });
      }
    }
    // Check if it's a valid MongoDB ObjectId
    else if (/^[0-9a-fA-F]{24}$/.test(eventId)) {
      event = await Event.findById(eventId.trim());
    } else {
      return res.status(400).json({ error: "Invalid event ID format" });
    }

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    console.error("Error fetching event:", error);
    res.status(500).json({
      error: "Failed to fetch event details",
      details:
        process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
