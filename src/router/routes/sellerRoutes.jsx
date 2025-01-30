import { lazy } from "react";

const Home = lazy(() => import("../../views/Home"));
const SellerDashboard = lazy(() =>
  import("../../views/seller/SellerDashboard")
);

const sellerRoutes = [
  {
    path: "/",
    element: <Home />,
    // Access the Home route as admin or the seller
    ability: ["admin", "seller"],
  },
  {
    path: "/seller/dashboard",
    element: <SellerDashboard />,
    // Access the Seller Dashboard as the seller
    ability: ["seller"],
  },
];

export { sellerRoutes };
