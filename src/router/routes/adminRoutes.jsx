import { lazy } from "react";

const AdminDashboard = lazy(() => import("../../views/admin/AdminDashboard"));
const Orders = lazy(() => import("../../views/admin/Orders"));
const Category = lazy(() => import("../../views/admin/Category"));
const Sellers = lazy(() => import("../../views/admin/Sellers"));
const PaymentRequest = lazy(() => import("../../views/admin/PaymentRequest"));
const ManageSellers = lazy(() => import("../../views/admin/ManageSellers"));
const SellerRequests = lazy(() => import("../../views/admin/SellerRequests"));
const SellerDetails = lazy(() => import("../../views/admin/SellerDetails"));
const ChatSeller = lazy(() => import("../../views/admin/ChatSeller"));
const OrderDetails = lazy(() => import("../../views/admin/OrderDetails"));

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
  {
    path: "admin/dashboard/seller-request",
    element: <SellerRequests />,
    // Access the SellerRequests route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/seller-details/:sellerId",
    element: <SellerDetails />,
    // Access the SellerDetails route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/chat-seller/:sellerId",
    element: <ChatSeller />,
    role: "admin",
  },
  {
    path: "admin/dashboard/chat-seller",
    element: <ChatSeller />,
    // Access the ChatSeller route only as admin
    role: "admin",
  },
  {
    path: "admin/dashboard/order-details/:orderId",
    element: <OrderDetails />,
    // Access the OrderDetails route only as admin
    role: "admin",
  },
];

export { adminRoutes };
