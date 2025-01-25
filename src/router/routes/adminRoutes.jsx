import { lazy } from "react";
// import Orders from "../../views/admin/Orders";
// import AdminDashboard from "../../views/admin/AdminDashboard";
const AdminDashboard = lazy(() => import("../../views/admin/AdminDashboard"));
const Orders = lazy(() => import("../../views/admin/Orders"));

const adminRoutes = [
  {
    path: "admin/dashboard",
    element: <AdminDashboard />,
    // Access the AdminDashboard route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/orders",
    element: <Orders />,
    // Access the Orders route only as admin
    role: "admin",
  },
];

export { adminRoutes };
