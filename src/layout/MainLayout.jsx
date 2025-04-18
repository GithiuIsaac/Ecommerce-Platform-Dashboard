import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useEffect, useState } from "react";
import { socket } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { updateCustomers, updateSellers } from "../store/Reducers/chatReducer";

function MainLayout() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo && userInfo.role === "seller") {
      socket.emit("add_seller", userInfo._id, userInfo);
    } else {
      socket.emit("add_admin", userInfo);
    }
  }, [userInfo]);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    socket.on("active_customers", (allCustomers) => {
      dispatch(updateCustomers(allCustomers));
    });
    socket.on("active_sellers", (allSellers) => {
      dispatch(updateSellers(allSellers));
    });
  });

  return (
    <div className="bg-[#cdcae9] w-full min-h-screen">
      <Header
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />
      <Sidebar
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />
      <div className="ml-0 lg:ml-[260px] pt-[95px] transition-all">
        <Outlet />
      </div>
      {/* <h1>Main Layout</h1> */}
      <Footer />
    </div>
  );
}

export default MainLayout;
