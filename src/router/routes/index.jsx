import MainLayout from "../../layout/MainLayout";
import privateRoutes from "./privateRoutes";

function getRoutes() {
  return {
    path: "/",
    element: <MainLayout />,
    children: privateRoutes,
  };
}

export { getRoutes };
