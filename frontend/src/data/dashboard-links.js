import { ACCOUNT_TYPE } from "../utils/constants";
import {
  VscAccount,
  VscAdd,
  VscArchive,
  VscDashboard,
  VscMortarBoard,
  VscVm,
  VscChecklist,
  VscOrganization,
} from "react-icons/vsc";

export const sidebarLinks = [
  {
    id: 1,
    name: "My Profile",
    path: "/dashboard/my-profile",
    icon: VscAccount,
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard/instructor",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: VscDashboard,
  },
  {
    id: 3,
    name: "My Courses",
    path: "/dashboard/my-courses",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: VscVm,
  },
  {
    id: 4,
    name: "Add Course",
    path: "/dashboard/add-course",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: VscAdd,
  },
  {
    id: 101,
    name: "Assignments",
    path: "/dashboard/assignments",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: VscChecklist,
  },
  {
    id: 102,
    name: "Students",
    path: "/dashboard/students",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: VscOrganization,
  },
  {
    id: 5,
    name: "Enrolled Courses",
    path: "/dashboard/enrolled-courses",
    type: ACCOUNT_TYPE.STUDENT,
    icon: VscMortarBoard,
  },
  {
    id: 103,
    name: "Assignments",
    path: "/dashboard/student-assignments",
    type: ACCOUNT_TYPE.STUDENT,
    icon: VscChecklist,
  },
  {
    id: 6,
    name: "Cart",
    path: "/dashboard/cart",
    type: ACCOUNT_TYPE.STUDENT,
    icon: VscArchive,
  },
  {
    id: 7,
    name: "Dashboard",
    path: "/dashboard/admin",
    type: ACCOUNT_TYPE.ADMIN,
    icon: VscDashboard,
  },
];
