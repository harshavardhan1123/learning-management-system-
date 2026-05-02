const mongoose = require("mongoose");
const User = require("./models/User.model");
const Course = require("./models/Course.model");
const Category = require("./models/Category.model");
const CourseProgress = require("./models/CourseProgress.model");
require("dotenv").config();

const seedCourses = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/learnify");
    console.log("Connected to MongoDB");

    // Create Categories
    const categoryNames = ["Web Development", "Data Science", "Machine Learning"];
    const categories = [];
    for (const name of categoryNames) {
      let category = await Category.findOne({ name });
      if (!category) {
        category = await Category.create({ name, description: `Learn ${name}` });
      }
      categories.push(category);
    }
    console.log("Categories created/found.");

    // Find Instructors
    const instructors = await User.find({ accountType: "instructor" });
    console.log(`Found ${instructors.length} instructors.`);

    const allCourses = [];

    // Create Courses
    for (const instructor of instructors) {
      for (let i = 1; i <= 2; i++) {
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        
        const course = await Course.create({
          courseName: `Course ${i} by ${instructor.firstName}`,
          courseDescription: `This is a great course about ${randomCategory.name}`,
          instructor: instructor._id,
          whatYouWillLearn: "You will learn many amazing things.",
          price: Math.floor(Math.random() * 5000) + 500, // random price between 500 and 5500
          thumbnail: `https://api.dicebear.com/5.x/initials/svg?seed=Course${i}`,
          tag: ["programming", randomCategory.name.toLowerCase().split(" ")[0]],
          category: randomCategory._id,
          status: "Published"
        });

        allCourses.push(course);

        // Update Instructor
        instructor.courses.push(course._id);
        await instructor.save();

        // Update Category
        randomCategory.courses.push(course._id);
        await randomCategory.save();
      }
    }
    console.log(`Created ${allCourses.length} courses.`);

    // Find Students
    const students = await User.find({ accountType: "student" });
    console.log(`Found ${students.length} students.`);

    // Enroll Students
    for (const student of students) {
      // Pick 3 random courses
      const enrolledCourses = [];
      while (enrolledCourses.length < 3 && allCourses.length >= 3) {
        const randomCourse = allCourses[Math.floor(Math.random() * allCourses.length)];
        if (!enrolledCourses.includes(randomCourse)) {
          enrolledCourses.push(randomCourse);
        }
      }

      for (const course of enrolledCourses) {
        // Create CourseProgress
        const courseProgress = await CourseProgress.create({
          courseId: course._id,
          userId: student._id,
          completedVideos: []
        });

        student.courses.push(course._id);
        student.courseProgress.push(courseProgress._id);
        
        course.studentEnrolled.push(student._id);
        await course.save();
      }
      await student.save();
    }
    console.log("Students enrolled.");

    mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding courses:", error);
    mongoose.disconnect();
  }
};

seedCourses();
