import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { createAssignment, getInstructorAssignments, getAssignmentSubmissions } from "../../../services/operations/assignmentAPI.service";
import { fetchInstructorCourses } from "../../../services/operations/courseDetailsAPI.service";
import IconBtn from "../../common/IconBtn";

export default function InstructorAssignments() {
  const { token } = useSelector((state) => state.auth);
  const [assignments, setAssignments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submissions, setSubmissions] = useState({});
  const [expandedAssignment, setExpandedAssignment] = useState(null);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchData = async () => {
      const [assignmentsRes, coursesRes] = await Promise.all([
        getInstructorAssignments(token),
        fetchInstructorCourses(token)
      ]);
      
      if (assignmentsRes) setAssignments(assignmentsRes);
      if (coursesRes) setCourses(coursesRes);
      setLoading(false);
    };
    fetchData();
  }, [token]);

  const onSubmit = async (data) => {
    const result = await createAssignment(data, token);
    if (result) {
      setAssignments([result, ...assignments]);
      reset();
    }
  };

  const handleViewSubmissions = async (assignmentId) => {
    if (expandedAssignment === assignmentId) {
      setExpandedAssignment(null);
      return;
    }
    setExpandedAssignment(assignmentId);
    if (!submissions[assignmentId]) {
      const result = await getAssignmentSubmissions(assignmentId, token);
      if (result) {
        setSubmissions({ ...submissions, [assignmentId]: result });
      }
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-medium text-richblack-5">Assignments</h1>
      
      <div className="bg-richblack-800 p-6 rounded-md border border-richblack-700">
        <h2 className="text-xl font-semibold text-richblack-5 mb-4">Create New Assignment</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-richblack-5" htmlFor="title">Assignment Title <sup className="text-pink-200">*</sup></label>
            <input
              id="title"
              placeholder="Enter assignment title"
              {...register("title", { required: true })}
              className="w-full form-style p-3 bg-richblack-700 rounded-md text-richblack-5 outline-none"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm text-richblack-5" htmlFor="description">Description <sup className="text-pink-200">*</sup></label>
            <textarea
              id="description"
              placeholder="Enter assignment details and instructions"
              {...register("description", { required: true })}
              className="w-full form-style p-3 bg-richblack-700 rounded-md text-richblack-5 outline-none min-h-[100px]"
            />
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex flex-col gap-2 w-full md:w-1/2">
              <label className="text-sm text-richblack-5" htmlFor="courseId">Course <sup className="text-pink-200">*</sup></label>
              <select
                id="courseId"
                defaultValue=""
                {...register("courseId", { required: true })}
                className="w-full form-style p-3 bg-richblack-700 rounded-md text-richblack-5 outline-none"
              >
                <option value="" disabled>Select a course</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>{course.courseName}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col gap-2 w-full md:w-1/2">
              <label className="text-sm text-richblack-5" htmlFor="deadline">Deadline <sup className="text-pink-200">*</sup></label>
              <input
                type="date"
                id="deadline"
                {...register("deadline", { required: true })}
                className="w-full form-style p-3 bg-richblack-700 rounded-md text-richblack-5 outline-none"
              />
            </div>
          </div>
          
          <div className="flex justify-end pt-4">
            <IconBtn type="submit" text="Create Assignment" />
          </div>
        </form>
      </div>

      <div className="bg-richblack-800 rounded-md border border-richblack-700 p-6">
        <h2 className="text-xl font-semibold text-richblack-5 mb-4">Past Assignments</h2>
        {loading ? (
          <div className="text-richblack-200">Loading assignments...</div>
        ) : assignments.length === 0 ? (
          <div className="text-richblack-200">No assignments created yet.</div>
        ) : (
          <div className="flex flex-col gap-4">
            {assignments.map((assignment) => (
              <div key={assignment._id} className="bg-richblack-700 p-4 rounded-md border border-richblack-600">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-yellow-50">{assignment.title}</h3>
                  <span className="bg-richblack-900 text-richblack-100 text-xs px-2 py-1 rounded-full">
                    Due: {new Date(assignment.deadline).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-richblack-100 text-sm mb-3">For Course: <span className="font-semibold text-richblack-50">{assignment.course?.courseName || "Unknown Course"}</span></p>
                <p className="text-richblack-300 text-sm whitespace-pre-wrap mb-4">{assignment.description}</p>
                
                <button
                  onClick={() => handleViewSubmissions(assignment._id)}
                  className="text-sm font-semibold text-yellow-50 hover:underline"
                >
                  {expandedAssignment === assignment._id ? "Hide Submissions" : "View Student Submissions"}
                </button>
                
                {expandedAssignment === assignment._id && (
                  <div className="mt-4 border-t border-richblack-600 pt-4">
                    {!submissions[assignment._id] ? (
                      <div className="text-sm text-richblack-200">Loading submissions...</div>
                    ) : submissions[assignment._id].length === 0 ? (
                      <div className="text-sm text-richblack-200">No submissions yet for this assignment.</div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        {submissions[assignment._id].map((sub, i) => (
                          <div key={i} className="flex justify-between items-center bg-richblack-800 p-3 rounded-md border border-richblack-700">
                            <div className="flex items-center gap-3">
                              <img src={sub.student?.image || `https://api.dicebear.com/5.x/initials/svg?seed=${sub.student?.firstName} ${sub.student?.lastName}`} alt="student" className="h-8 w-8 rounded-full" />
                              <div className="flex flex-col">
                                <span className="text-sm font-medium text-richblack-5">{sub.student?.firstName} {sub.student?.lastName}</span>
                                <span className="text-xs text-richblack-400">Submitted: {new Date(sub.submittedAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <a href={sub.fileUrl} target="_blank" rel="noreferrer" className="px-3 py-1 bg-richblack-700 text-richblack-50 text-xs font-semibold rounded hover:bg-richblack-600">
                              View File
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
