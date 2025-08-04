const mongoose = require("mongoose");
require("dotenv").config();


const DB = process.env.MONGODB_URL;

const connectDB = async () => {
  try {
    await mongoose.connect(DB);
    console.log("Connected to MongoDB");
  } catch (e) {
    console.error("Failed to connect to MongoDB:", e);
    process.exit(1);
  }
};

module.exports = connectDB;
