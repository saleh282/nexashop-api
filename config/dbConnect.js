const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.DATABASE);
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ Database connection failed");
  console.log(err.message);
  }
};

module.exports = dbConnect;
