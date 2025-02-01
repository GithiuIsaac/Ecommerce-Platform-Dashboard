import { lazy } from "react";

const Home = lazy(() => import("../../views/Home"));
const SellerDashboard = lazy(() =>
  import("../../views/seller/SellerDashboard")
);
const NewProduct = lazy(() => import("../../views/seller/NewProduct"));
const Products = lazy(() => import("../../views/seller/Products"));
const DiscountProducts = lazy(() =>
  import("../../views/seller/DiscountProducts")
);
const Orders = lazy(() => import("../../views/seller/Orders"));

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
    // Access the Products Dashboard as the seller
    ability: ["seller"],
  },
  {
    path: "/seller/dashboard/discount-product",
    element: <DiscountProducts />,
    // Access the Discounted Products Dashboard as the seller
    ability: ["seller"],
  },
  {
    path: "/seller/dashboard/orders",
    element: <Orders />,
    // Access the Seller Orders Dashboard as the seller
    ability: ["seller"],
  },
];

export { sellerRoutes };
