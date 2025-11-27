const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    numTickets: {
      type: Number,
      required: true,
      min: 1,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "confirmed",
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        ret._id = ret._id.toString();
        ret.id = ret._id;
        ret.eventId = ret.eventId.toString();
        ret.createdAt = ret.createdAt.toISOString();
        ret.updatedAt = ret.updatedAt.toISOString();
        return ret;
      },
    },
  }
);

// Add a pre-save hook to validate available seats
bookingSchema.pre("save", async function (next) {
  try {
    const event = await mongoose.model("Event").findById(this.eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    if (this.numTickets > event.availableSeats) {
      throw new Error("Not enough available seats");
    }

    // Update available seats
    event.availableSeats -= this.numTickets;
    await event.save();

    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model("Booking", bookingSchema);
