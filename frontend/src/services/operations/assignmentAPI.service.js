import { toast } from "react-hot-toast";
import { apiConnector } from "../apiConnector.service";
import { assignmentEndpoints, profileEndpoints } from "../apis.service";

const { CREATE_ASSIGNMENT_API, GET_INSTRUCTOR_ASSIGNMENTS_API, GET_STUDENT_ASSIGNMENTS_API } = assignmentEndpoints;
const { GET_INSTRUCTOR_STUDENTS_API } = profileEndpoints;

export const createAssignment = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Creating Assignment...");
  try {
    const response = await apiConnector("POST", CREATE_ASSIGNMENT_API, data, {
      Authorization: `Bearer ${token}`,
    });

    if (!response?.data?.success) {
      throw new Error(response.data.message);
    }
    toast.success("Assignment Created Successfully");
    result = response?.data?.assignment;
  } catch (error) {
    toast.error(error.message);
  }
  toast.dismiss(toastId);
  return result;
};

export const getInstructorAssignments = async (token) => {
  let result = [];
  try {
    const response = await apiConnector("GET", GET_INSTRUCTOR_ASSIGNMENTS_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Assignments");
    }
    result = response?.data?.assignments;
  } catch (error) {
    toast.error(error.message);
  }
  return result;
};

export const getStudentAssignments = async (token) => {
  let result = [];
  try {
    const response = await apiConnector("GET", GET_STUDENT_ASSIGNMENTS_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Assignments");
    }
    result = response?.data?.assignments;
  } catch (error) {
    toast.error(error.message);
  }
  return result;
};

export const getInstructorStudents = async (token) => {
  let result = [];
  try {
    const response = await apiConnector("GET", GET_INSTRUCTOR_STUDENTS_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Students");
    }
    result = response?.data?.students;
  } catch (error) {
    toast.error(error.message);
  }
  return result;
};

export const submitAssignment = async (data, token) => {
  let result = null;
  const toastId = toast.loading("Uploading submission...");
  try {
    const response = await apiConnector("POST", assignmentEndpoints.SUBMIT_ASSIGNMENT_API, data, {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Submit Assignment");
    }
    toast.success("Assignment Submitted Successfully");
    result = response?.data?.submission;
  } catch (error) {
    toast.error(error.message);
  }
  toast.dismiss(toastId);
  return result;
};

export const getAssignmentSubmissions = async (assignmentId, token) => {
  let result = [];
  try {
    const response = await apiConnector("POST", assignmentEndpoints.GET_ASSIGNMENT_SUBMISSIONS_API, { assignmentId }, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Submissions");
    }
    result = response?.data?.submissions;
  } catch (error) {
    toast.error(error.message);
  }
  return result;
};

export const getStudentSubmissions = async (token) => {
  let result = [];
  try {
    const response = await apiConnector("GET", assignmentEndpoints.GET_STUDENT_SUBMISSIONS_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) {
      throw new Error("Could Not Fetch Your Submissions");
    }
    result = response?.data?.submissions;
  } catch (error) {
    toast.error(error.message);
  }
  return result;
};
