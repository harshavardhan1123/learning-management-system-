import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getStudentAssignments, submitAssignment, getStudentSubmissions } from "../../../services/operations/assignmentAPI.service";
import IconBtn from "../../common/IconBtn";

export default function StudentAssignments() {
  const { token } = useSelector((state) => state.auth);
  const [assignments, setAssignments] = useState([]);
  const [mySubmissions, setMySubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const [assignmentsRes, submissionsRes] = await Promise.all([
        getStudentAssignments(token),
        getStudentSubmissions(token)
      ]);
      if (assignmentsRes) setAssignments(assignmentsRes);
      if (submissionsRes) setMySubmissions(submissionsRes);
      setLoading(false);
    };
    fetchData();
  }, [token]);

  const handleFileChange = (e, assignmentId) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFiles({ ...selectedFiles, [assignmentId]: e.target.files[0] });
    }
  };

  const handleSubmission = async (assignmentId) => {
    const file = selectedFiles[assignmentId];
    if (!file) return;

    const formData = new FormData();
    formData.append("assignmentId", assignmentId);
    formData.append("assignmentFile", file);

    const result = await submitAssignment(formData, token);
    if (result) {
      setMySubmissions([...mySubmissions, result]);
      const newFiles = { ...selectedFiles };
      delete newFiles[assignmentId];
      setSelectedFiles(newFiles);
    }
  };

  return (
    <div>
      <h1 className="mb-14 text-3xl font-medium text-richblack-5">Course Assignments</h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="spinner"></div>
        </div>
      ) : assignments.length === 0 ? (
        <div className="flex justify-center items-center h-[50vh] flex-col gap-4">
          <p className="text-richblack-200 text-xl font-medium">No pending assignments for your enrolled courses.</p>
          <p className="text-richblack-400 text-sm">When your instructors assign work, it will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {assignments.map((assignment, index) => {
            const deadlineDate = new Date(assignment.deadline);
            const isPastDue = deadlineDate < new Date();
            const mySubmission = mySubmissions.find(sub => sub.assignment === assignment._id);
            const hasSubmitted = !!mySubmission;
            
            
            return (
              <div key={index} className="bg-richblack-800 p-6 rounded-md border border-richblack-700 flex flex-col h-full hover:scale-[1.02] transition-all duration-200">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-richblack-300 mb-1 block">
                      {assignment.course?.courseName || "General"}
                    </span>
                    <h3 className="text-xl font-bold text-richblack-5">{assignment.title}</h3>
                  </div>
                  <div className={`text-xs px-3 py-1 rounded-full font-semibold ${isPastDue ? 'bg-pink-900 text-pink-200' : 'bg-caribbeangreen-900 text-caribbeangreen-200'}`}>
                    {isPastDue ? "Past Due" : "Active"}
                  </div>
                </div>
                
                <p className="text-richblack-300 text-sm flex-1 whitespace-pre-wrap mb-6">
                  {assignment.description}
                </p>
                
                <div className="mt-auto border-t border-richblack-700 pt-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-richblack-400">Instructor</span>
                    <span className="text-sm font-medium text-richblack-100">
                      {assignment.instructor?.firstName} {assignment.instructor?.lastName}
                    </span>
                  </div>
                  <div className="flex flex-col sm:text-right">
                    <span className="text-xs text-richblack-400">Deadline</span>
                    <span className={`text-sm font-medium ${isPastDue ? 'text-pink-200' : 'text-yellow-50'}`}>
                      {deadlineDate.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>

                {hasSubmitted ? (
                  <div className="mt-2 p-3 bg-caribbeangreen-900/40 rounded-md border border-caribbeangreen-900 flex justify-between items-center">
                    <span className="text-sm text-caribbeangreen-50">✓ Successfully submitted</span>
                    <a href={mySubmission.fileUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-300 hover:underline">View File</a>
                  </div>
                ) : (
                  <div className="mt-2 flex flex-col gap-3 border-t border-richblack-700 pt-4">
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(e, assignment._id)}
                      className="text-sm text-richblack-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-richblack-700 file:text-richblack-50 hover:file:bg-richblack-600 transition-all cursor-pointer"
                    />
                    <button
                      onClick={() => handleSubmission(assignment._id)}
                      disabled={!selectedFiles[assignment._id]}
                      className={`px-4 py-2 rounded-md font-semibold text-sm transition-all duration-200 ${selectedFiles[assignment._id] ? 'bg-yellow-50 text-black hover:scale-95' : 'bg-richblack-700 text-richblack-300 cursor-not-allowed'}`}
                    >
                      Submit Assignment
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
