const Assignment = require("../models/Assignment.model");
const Course = require("../models/Course.model");
const User = require("../models/User.model");
const AssignmentSubmission = require("../models/AssignmentSubmission.model");
const { uploadToCloudinary } = require("../utils/cloudinary.util");

exports.createAssignment = async (req, res) => {
  try {
    const { title, description, courseId, deadline } = req.body;
    const instructorId = req.user.id;

    if (!title || !description || !courseId || !deadline) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const assignment = await Assignment.create({
      title,
      description,
      course: courseId,
      instructor: instructorId,
      deadline,
    });

    return res.status(201).json({ success: true, message: "Assignment created successfully", assignment });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInstructorAssignments = async (req, res) => {
  try {
    const instructorId = req.user.id;
    const assignments = await Assignment.find({ instructor: instructorId }).populate("course", "courseName").sort({ createdAt: -1 });
    return res.status(200).json({ success: true, assignments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentAssignments = async (req, res) => {
  try {
    const studentId = req.user.id;
    const userDetails = await User.findById(studentId).populate("courses");
    
    if (!userDetails || !userDetails.courses) {
        return res.status(200).json({ success: true, assignments: [] });
    }
    
    const enrolledCourseIds = userDetails.courses.map((course) => course._id);

    const assignments = await Assignment.find({ course: { $in: enrolledCourseIds } })
      .populate("course", "courseName")
      .populate("instructor", "firstName lastName")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, assignments });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.body;
    const studentId = req.user.id;
    const assignmentFile = req.files?.assignmentFile;

    if (!assignmentId || !assignmentFile) {
      return res.status(400).json({ success: false, message: "Assignment ID and File are required" });
    }

    const fileUpload = await uploadToCloudinary(
      assignmentFile,
      process.env.FOLDER_NAME,
      1000,
      1000
    );

    const submission = await AssignmentSubmission.create({
      assignment: assignmentId,
      student: studentId,
      fileUrl: fileUpload.secure_url,
    });

    return res.status(201).json({ success: true, message: "Assignment submitted successfully", submission });
  } catch (error) {
    console.error("CRITICAL SUBMISSION ERROR:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAssignmentSubmissions = async (req, res) => {
  try {
    const { assignmentId } = req.body;
    const submissions = await AssignmentSubmission.find({ assignment: assignmentId })
      .populate("student", "firstName lastName email image")
      .sort({ submittedAt: -1 });

    return res.status(200).json({ success: true, submissions });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStudentSubmissions = async (req, res) => {
  try {
    const studentId = req.user.id;
    const submissions = await AssignmentSubmission.find({ student: studentId });
    return res.status(200).json({ success: true, submissions });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
