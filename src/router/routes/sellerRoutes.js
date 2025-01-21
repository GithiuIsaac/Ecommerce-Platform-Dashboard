import { lazy } from "react";

const Home = lazy(() => import("../../views/Home"));

const sellerRoutes = [
  {
    path: "/",
    element: <Home />,
    // Access the Home route as admin or the seller
    ability: ["admin", "seller"],
  },
];

export default sellerRoutes;
