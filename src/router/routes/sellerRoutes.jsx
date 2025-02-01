import { lazy } from "react";

const Home = lazy(() => import("../../views/Home"));
const SellerDashboard = lazy(() =>
  import("../../views/seller/SellerDashboard")
);
const NewProduct = lazy(() => import("../../views/seller/NewProduct"));
const Products = lazy(() => import("../../views/seller/Products"));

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
  {
    path: "/seller/dashboard/add-product",
    element: <NewProduct />,
    // Access the New Product Dashboard as the seller
    ability: ["seller"],
  },
  {
    path: "/seller/dashboard/products",
    element: <Products />,
    // Access the New Product Dashboard as the seller
    ability: ["seller"],
  },
];

export { sellerRoutes };
