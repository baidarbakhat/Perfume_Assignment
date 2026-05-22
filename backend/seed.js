const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Perfume = require("./models/Perfume");
const samplePerfumes = require("./data/samplePerfumes");

dotenv.config();

const seedPerfumes = async () => {
  try {
    await connectDB();
    await Perfume.deleteMany({});
    await Perfume.insertMany(samplePerfumes);

    console.log("Sample perfumes added successfully");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedPerfumes();
