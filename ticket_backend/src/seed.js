require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Event = require("./models/Event");

(async () => {
  try {
    await connectDB();

    await Event.deleteMany();

    await Event.insertMany([
      {
        title: "Music Concert",
        description: "Live music concert with popular bands.",
        date: new Date("2025-01-10T19:00:00Z"),
        totalSeats: 100,
        availableSeats: 100,
      },
      {
        title: "Tech Talk",
        description: "Tech talk on modern web development.",
        date: new Date("2025-02-05T17:00:00Z"),
        totalSeats: 80,
        availableSeats: 80,
      },
      {
        title: "Workshop",
        description: "Hands-on workshop on Node.js and Express.",
        date: new Date("2025-03-15T10:00:00Z"),
        totalSeats: 50,
        availableSeats: 50,
      },
    ]);

    console.log("Sample events seeded");
  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
})();
