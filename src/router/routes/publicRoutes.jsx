import { lazy } from "react";

// import Login from "../../views/auth/Login";
// Using Lazy load
const Login = lazy(() => import("../../views/auth/Login"));
// import Register from "../../views/auth/Register";
const Register = lazy(() => import("../../views/auth/Register"));

const publicRoutes = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
];

export default publicRoutes;
