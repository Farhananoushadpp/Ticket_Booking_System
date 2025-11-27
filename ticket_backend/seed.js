const mongoose = require("mongoose");
const Event = require("./models/Event");
require("dotenv").config();

const sampleEvents = [
  {
    title: "Summer Music Festival 2025",
    description:
      "The biggest music festival of the year featuring top artists from around the world.",
    date: new Date("2025-07-15T19:00:00"),
    location: "City Park Amphitheater",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    price: 99.99,
    availableSeats: 500,
    totalSeats: 500,
    category: "Music",
  },
  {
    title: "Tech Conference 2025",
    description:
      "Annual technology conference showcasing the latest in software development and innovation.",
    date: new Date("2025-09-20T09:00:00"),
    location: "Convention Center",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f96d5558?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    price: 249.99,
    availableSeats: 300,
    totalSeats: 300,
    category: "Technology",
    featured: true,
  },
  {
    title: "Food & Wine Expo",
    description:
      "Experience the finest cuisine and wines from top chefs and winemakers.",
    date: new Date("2025-08-05T17:00:00"),
    location: "Downtown Expo Hall",
    image:
      "https://images.unsplash.com/photo-1504674900247-087703934569?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    price: 75.5,
    availableSeats: 200,
    totalSeats: 200,
    category: "Food & Drink",
  },
  {
    title: "Marathon 2025",
    description:
      "Annual city marathon with routes through the most scenic parts of the city.",
    date: new Date("2025-10-10T06:00:00"),
    location: "City Center",
    image:
      "https://images.unsplash.com/photo-1530137073521-1e72acd1c2a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    price: 45.0,
    availableSeats: 1000,
    totalSeats: 1000,
    category: "Sports",
    featured: true,
  },
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    const conn = await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ticket-booking",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Clear existing data
    console.log("Clearing existing events...");
    await Event.deleteMany({});

    // Insert sample events
    console.log("Seeding events...");
    await Event.insertMany(sampleEvents);

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Execute the seed function
seedDB();
