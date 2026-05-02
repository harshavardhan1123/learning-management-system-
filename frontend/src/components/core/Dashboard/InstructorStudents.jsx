import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getInstructorStudents } from "../../../services/operations/assignmentAPI.service";

export default function InstructorStudents() {
  const { token } = useSelector((state) => state.auth);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      const result = await getInstructorStudents(token);
      if (result) {
        setStudents(result);
      }
      setLoading(false);
    };
    fetchStudents();
  }, [token]);

  return (
    <div>
      <h1 className="mb-14 text-3xl font-medium text-richblack-5">My Students</h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="spinner"></div>
        </div>
      ) : students.length === 0 ? (
        <div className="flex justify-center items-center h-[50vh]">
          <p className="text-richblack-200 text-xl font-medium">No students enrolled in your courses yet.</p>
        </div>
      ) : (
        <div className="bg-richblack-800 rounded-md border border-richblack-700">
          <div className="flex flex-col sm:flex-row border-b border-richblack-700 bg-richblack-900/50 p-6">
            <p className="w-full sm:w-[45%] text-sm font-medium uppercase text-richblack-100">Student</p>
            <p className="w-full sm:w-[55%] text-sm font-medium uppercase text-richblack-100 mt-4 sm:mt-0">Enrolled Course</p>
          </div>
          
          {students.map((student, index) => (
            <div key={index} className="flex flex-col sm:flex-row items-center border-b border-richblack-700 p-6 last:border-none gap-6 sm:gap-0">
              <div className="flex w-full sm:w-[45%] gap-4 items-center">
                <img
                  src={student.image || `https://api.dicebear.com/5.x/initials/svg?seed=${student.firstName} ${student.lastName}`}
                  alt="student"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <p className="text-lg font-semibold text-richblack-5">{student.firstName} {student.lastName}</p>
                  <p className="text-sm text-richblack-300">{student.email}</p>
                </div>
              </div>
              <div className="flex w-full sm:w-[55%]">
                <p className="text-md font-medium text-yellow-50">{student.courseName}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
