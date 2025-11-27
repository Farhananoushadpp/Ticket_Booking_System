const Event = require("../models/Event");

// GET /api/events
exports.getEvents = async (req, res, next) => {
  try {
    const events = await Event.find().sort({ date: 1 }).lean();

    const data = events.map((event) => ({
      id: event._id,
      title: event.title,
      description: event.description,
      date: event.date,
      totalSeats: event.totalSeats,
      availableSeats: event.availableSeats,
    }));

    return res.status(200).json({
      success: true,
      message: "Events fetched successfully",
      data,
    });
  } catch (err) {
    next(err);
  }
};
