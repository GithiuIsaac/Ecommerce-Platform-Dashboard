import { lazy } from "react";
// import ManageSellers from "../../views/admin/ManageSellers";
// import PaymentRequest from "../../views/admin/PaymentRequest";
// import Sellers from "../../views/admin/Sellers";
// import Category from "../../views/admin/Category";
// import Orders from "../../views/admin/Orders";
// import AdminDashboard from "../../views/admin/AdminDashboard";
const AdminDashboard = lazy(() => import("../../views/admin/AdminDashboard"));
const Orders = lazy(() => import("../../views/admin/Orders"));
const Category = lazy(() => import("../../views/admin/Category"));
const Sellers = lazy(() => import("../../views/admin/Sellers"));
const PaymentRequest = lazy(() => import("../../views/admin/PaymentRequest"));
const ManageSellers = lazy(() => import("../../views/admin/ManageSellers"));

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
  {
    path: "admin/dashboard/payment-request",
    element: <PaymentRequest />,
    // Access the Payment Requests route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/manage-sellers",
    element: <ManageSellers />,
    // Access the ManageSellers route only as admin
    role: "admin",
  },
];

export { adminRoutes };
