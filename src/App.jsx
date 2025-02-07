import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Router from "./router/Router";
import publicRoutes from "./router/routes/publicRoutes";
import { getRoutes } from "./router/routes";
import { get_user_info } from "./store/Reducers/authReducer";

function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  const [allRoutes, setAllRoutes] = useState([...publicRoutes]);
  // Add loading state tracking
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const routes = getRoutes();
    setAllRoutes([...allRoutes, routes]);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (token) {
      dispatch(get_user_info());
      // setAllRoutes([...allRoutes, routes]);
    }
  }, [token]);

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
