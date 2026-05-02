const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User.model");
const Profile = require("./models/Profile.model");
require("dotenv").config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/learnify");
    console.log("Connected to MongoDB");

    const hashedPassword = await bcrypt.hash("123456789", 10);

    // Add 100 students
    for (let i = 1; i <= 100; i++) {
      const firstName = `student${i}`;
      const lastName = `user`;
      const email = `${firstName}@gmail.com`;

      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        const profileData = await Profile.create({
          gender: null,
          dateOfBirth: null,
          about: null,
          contactNo: null,
        });

        await User.create({
          firstName,
          lastName,
          email,
          password: hashedPassword,
          accountType: "student",
          additionalDetails: profileData._id,
          approved: true,
          image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName}_${lastName}`,
        });
      }
    }
    console.log("100 Students seeded.");

    // Add 40 instructors
    for (let i = 1; i <= 40; i++) {
      const firstName = `instructor${i}`;
      const lastName = `user`;
      const email = `${firstName}@gmail.com`;

      const existingUser = await User.findOne({ email });
      if (!existingUser) {
        const profileData = await Profile.create({
          gender: null,
          dateOfBirth: null,
          about: null,
          contactNo: null,
        });

        await User.create({
          firstName,
          lastName,
          email,
          password: hashedPassword,
          accountType: "instructor",
          additionalDetails: profileData._id,
          approved: true,
          image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName}_${lastName}`,
        });
      }
    }
    console.log("40 Instructors seeded.");

    mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding database:", error);
    mongoose.disconnect();
  }
};

seedDatabase();
