const Event = require("../models/Event");
const Booking = require("../models/Booking");

async function createBooking({ eventId, name, email, quantity }) {
  const event = await Event.findById(eventId);
  if (!event) {
    return {
      success: false,
      statusCode: 404,
      message: "Event not found",
      data: null,
    };
  }

  if (quantity > event.availableSeats) {
    return {
      success: false,
      statusCode: 400,
      message: "Not enough available seats",
      data: {
        availableSeats: event.availableSeats,
      },
    };
  }

  event.availableSeats -= quantity;
  await event.save();

  const booking = await Booking.create({
    eventId,
    userName: name,
    email,
    quantity,
  });

  return {
    success: true,
    statusCode: 201,
    message: "Booking created successfully",
    data: {
      booking,
      event,
    },
  };
}

module.exports = { createBooking };
