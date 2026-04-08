require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const existingAdmin = await User.findOne({ username: "admin" });

  if (existingAdmin) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashed = await bcrypt.hash("Admin@123", 10);

  await User.create({
    username: "admin",
    fullName: "System Admin",
    password: hashed,
    role: "ADMIN",
    status: "APPROVED",
  });

  console.log("Admin created successfully");
  process.exit();
});
