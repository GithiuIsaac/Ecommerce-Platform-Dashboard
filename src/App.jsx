import { useState } from "react";
import Router from "./router/Router";
import publicRoutes from "./router/routes/publicRoutes";

function App() {
  const [allRoutes, setAllRoutes] = useState([...publicRoutes]);
  // Display all routes
  console.log(allRoutes);
  return (
    <div>
      <Router allRoutes={allRoutes} />
    </div>
  );
}

export default App;
