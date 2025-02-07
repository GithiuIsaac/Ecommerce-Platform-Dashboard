import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function Home() {
  const { role } = useSelector((state) => state.auth);
  if (role === "seller") {
    return (
      <Navigate
        to="/seller/dashboard"
        replace
      />
    );
  } else if (role === "admin") {
    return (
      <Navigate
        to="/admin/dashboard"
        replace
      />
    );
  }

  // If no role is specified, user is likely not logged in
  // Redirect to seller login page
  else
    return (
      <Navigate
        to="/login"
        replace
      />
    );
}

export default Home;
