import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useState } from "react";

function MainLayout() {
  const [showSidebar, setShowSidebar] = useState(false);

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
