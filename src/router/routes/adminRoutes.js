import { lazy } from "react";
// import AdminDashboard from "../../views/admin/AdminDashboard";
const AdminDashboard = lazy(() => import("../../views/admin/AdminDashboard"));

const adminRoutes = [
  {
    path: "admin/dashboard",
    element: <AdminDashboard />,
    // Access the AdminDashboard route only as admin
    role: "admin",
  },
];

export default adminRoutes;
