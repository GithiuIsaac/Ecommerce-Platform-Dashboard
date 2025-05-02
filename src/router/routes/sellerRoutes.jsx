import { lazy } from "react";
const SellerDashboard = lazy(() =>
  import("../../views/seller/SellerDashboard")
);
const NewProduct = lazy(() => import("../../views/seller/NewProduct"));
const Products = lazy(() => import("../../views/seller/Products"));
const DiscountProducts = lazy(() =>
  import("../../views/seller/DiscountProducts")
);
const Orders = lazy(() => import("../../views/seller/Orders"));
const Payments = lazy(() => import("../../views/seller/Payments"));
const SellerToCustomer = lazy(() =>
  import("../../views/seller/SellerToCustomer")
);
const SellerToAdmin = lazy(() => import("../../views/seller/SellerToAdmin"));
const Profile = lazy(() => import("../../views/seller/Profile"));
const EditProduct = lazy(() => import("../../views/seller/EditProduct"));
const AddBanner = lazy(() => import("../../views/seller/AddBanner"));
const OrderDetails = lazy(() => import("../../views/seller/OrderDetails"));
const Pending = lazy(() => import("../../views/Pending"));
const Inactive = lazy(() => import("../../views/Inactive"));
const Success = lazy(() => import("../../views/Success"));

const sellerRoutes = [
  {
    path: "/seller/account-pending",
    element: <Pending />,
    // Account Pending
    ability: "seller",
  },
  {
    path: "/seller/account-inactive",
    element: <Inactive />,
    // Account Inactive
    ability: "seller",
  },
  {
    path: "/seller/dashboard",
    element: <SellerDashboard />,
    // Access the Seller Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/add-product",
    element: <NewProduct />,
    // Access the New Product Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/edit-product/:productId",
    element: <EditProduct />,
    // Access the Edit Product Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/add-banner/:productId",
    element: <AddBanner />,
    // Access the Add Product Banner Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/products",
    element: <Products />,
    // Access the Products Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/discount-product",
    element: <DiscountProducts />,
    // Access the Discounted Products Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/orders",
    element: <Orders />,
    // Access the Seller Orders Dashboard as the seller
    role: "seller",
    // Inactive sellers should be able to view their orders
    visibility: ["active, inactive"],
  },
  {
    path: "/seller/dashboard/order/details/:orderId",
    element: <OrderDetails />,
    // Access the Seller Order Details Dashboard as the seller
    role: "seller",
    // Inactive sellers should be able to view their orders
    visibility: ["active, inactive"],
  },
  {
    path: "/seller/dashboard/payments",
    element: <Payments />,
    // Access the Seller Payments Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/chat-support",
    element: <SellerToAdmin />,
    // Access the Chat to Support Dashboard as the seller
    role: "seller",
    // Inactive, new sellers should be able to chat with the admin
    visibility: ["active, inactive", "pending"],
  },
  {
    path: "/seller/dashboard/chat-customer/:customerId",
    element: <SellerToCustomer />,
    // Access the Chat to Customer Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/chat-customer",
    element: <SellerToCustomer />,
    // Access the Chat to Customer Dashboard as the seller
    role: "seller",
    status: "active",
  },
  {
    path: "/seller/dashboard/profile",
    element: <Profile />,
    // Access the Seller Profile Dashboard as the seller
    role: "seller",
    // status: "active",
    visibility: ["active, inactive", "pending"],
  },
  {
    path: "/success?",
    element: <Success />,
    role: "seller",
    visibility: ["active, inactive", "pending"],
  },
];

export { sellerRoutes };
