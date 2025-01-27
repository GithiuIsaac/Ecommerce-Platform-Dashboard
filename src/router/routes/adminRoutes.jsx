import { lazy } from "react";
// import Sellers from "../../views/admin/Sellers";
// import Category from "../../views/admin/Category";
// import Orders from "../../views/admin/Orders";
// import AdminDashboard from "../../views/admin/AdminDashboard";
const AdminDashboard = lazy(() => import("../../views/admin/AdminDashboard"));
const Orders = lazy(() => import("../../views/admin/Orders"));
const Category = lazy(() => import("../../views/admin/Category"));
const Sellers = lazy(() => import("../../views/admin/Sellers"));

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
  {
    path: "admin/dashboard/category",
    element: <Category />,
    // Access the Categories route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/sellers",
    element: <Sellers />,
    // Access the Sellers route only as admin
    role: "admin",
  },
];

export { adminRoutes };
