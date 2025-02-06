import { useEffect, useState } from "react";
import Router from "./router/Router";
import publicRoutes from "./router/routes/publicRoutes";
import { getRoutes } from "./router/routes";

function App() {
  const [allRoutes, setAllRoutes] = useState([...publicRoutes]);
  // Add loading state tracking
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const routes = getRoutes();
    setAllRoutes([...allRoutes, routes]);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return <div>Loading...</div>; // Loading component
  }

  // console.log("Current routes:", allRoutes);

  return (
    <div>
      <Router allRoutes={allRoutes} />
    </div>
  );
}

export default App;
