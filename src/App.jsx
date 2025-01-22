import { useEffect, useState } from "react";
import Router from "./router/Router";
import publicRoutes from "./router/routes/publicRoutes";
import { getRoutes } from "./router/routes";

function App() {
  const [allRoutes, setAllRoutes] = useState([...publicRoutes]);
  // Display all routes
  // console.log(allRoutes);

  useEffect(() => {
    const routes = getRoutes();
    setAllRoutes([...allRoutes, routes]);
    // console.log(routes);
  }, []);
  return (
    <div>
      <Router allRoutes={allRoutes} />
    </div>
  );
}

export default App;
