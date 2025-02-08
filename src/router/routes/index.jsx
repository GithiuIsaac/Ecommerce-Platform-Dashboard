import MainLayout from "../../layout/MainLayout";
import privateRoutes from "./privateRoutes";
import ProtectRoute from "./ProtectRoute";

function getRoutes() {
  privateRoutes.map((route) => {
    // View the route structure
    // console.log(route);

    route.element = <ProtectRoute route={route}>{route.element}</ProtectRoute>;
  });

  return {
    path: "/",
    element: <MainLayout />,
    children: privateRoutes,
  };
}

export { getRoutes };
