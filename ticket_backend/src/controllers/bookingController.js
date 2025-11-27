const { createBooking } = require("../services/bookingService");

// POST /api/bookings
exports.createBooking = async (req, res, next) => {
  try {
    const { eventId, name, email } = req.body;
    const quantity = Number(req.body.quantity);

    if (
      !eventId ||
      !name ||
      !email ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Validation failed: eventId, name, email, quantity (positive integer) are required",
        data: null,
      });
    }

    const result = await createBooking({ eventId, name, email, quantity });

    return res.status(result.statusCode).json({
      success: result.success,
      message: result.message,
      data: result.data,
    });
  } catch (err) {
    next(err);
  }
};
