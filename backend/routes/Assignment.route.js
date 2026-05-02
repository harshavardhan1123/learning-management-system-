const express = require("express");
const router = express.Router();
const { auth, isInstructor, isStudent } = require("../middlewares/auth.middleware");
const { createAssignment, getInstructorAssignments, getStudentAssignments, submitAssignment, getAssignmentSubmissions, getStudentSubmissions } = require("../controllers/Assignment.controller");

router.post("/createAssignment", auth, isInstructor, createAssignment);
router.get("/getInstructorAssignments", auth, isInstructor, getInstructorAssignments);
router.get("/getStudentAssignments", auth, isStudent, getStudentAssignments);

router.post("/submitAssignment", auth, isStudent, submitAssignment);
router.post("/getAssignmentSubmissions", auth, isInstructor, getAssignmentSubmissions);
router.get("/getStudentSubmissions", auth, isStudent, getStudentSubmissions);

module.exports = router;
