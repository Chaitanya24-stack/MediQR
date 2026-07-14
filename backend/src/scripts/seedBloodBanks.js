require("dotenv").config();

const mongoose = require("mongoose");

const BloodBank = require("../models/BloodBank");
const bloodBanks = require("../data/bloodBanks");

const seedBloodBanks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    // Delete old data
    await BloodBank.deleteMany();

    // Insert new data
    await BloodBank.insertMany(bloodBanks);

    console.log("✅ Blood Banks Seeded Successfully");

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

seedBloodBanks();