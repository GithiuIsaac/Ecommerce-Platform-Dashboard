import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getNav } from "../navigation";
import { SlLogout } from "react-icons/sl";
import { logout } from "../store/Reducers/authReducer";

function SideBar({ showSidebar, setShowSidebar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role } = useSelector((state) => state.auth);
  // Get current path name from the route
  const { pathname } = useLocation();

  // console.log("Path Name: " + pathname);
  const [allNav, setAllNav] = useState([]);

  // Get the logged in user, whether seller or admin
  // Display the sidebar appropriately
  useEffect(() => {
    const navs = getNav(role);
    setAllNav(navs);
  }, [role]);
  // console.log(allNav);

  return (
    <div>
      <div
        onClick={() => setShowSidebar(false)}
        className={`fixed duration-200 ${
          !showSidebar ? "invisible" : "visible"
        } w-screen h-screen bg-[#22292f80] top-0 left-0 z-10`}></div>
      <div
        className={`w-[260px] fixed bg-[#b5b8ef] z-50 top-0 h-screen shadow-[0_0_15px_0_rgb(34_41_47_/_5%)] transition-all ${
          showSidebar ? "left-0" : "-left-[260px] lg:left-0"
        }`}>
        <div className="h-[70px] flex justify-center items-center">
          <Link
            to="/"
            className="w-[180px] h-[50px]">
            <img
              className="w-full h-full"
              src="/images/logo.png"
              alt="logo"
            />
          </Link>
        </div>

        <div className="px-[16px]">
          <ul>
            {allNav.map((nav, num) => (
              <li key={num}>
                <Link
                  to={nav.path}
                  className={`${
                    pathname === nav.path
                      ? "bg-blue-600 shadow-indigo-500/50 text-white duration-500 px-2"
                      : "text-[#030811] font-bold duration-200"
                  } px-[12-px] py-[9px] rounded-sm flex justify-start items-center gap-[12px] hover:pl-4 transition-all w-full mb-1`}>
                  <span>{nav.icon}</span>
                  <span>{nav.title}</span>
                </Link>
              </li>
            ))}
            <li>
              <button
                onClick={() => dispatch(logout({ navigate, role }))}
                className="text-[#030811] font-bold duration-200 px-[12-px] py-[9px] rounded-sm flex justify-start items-center gap-[12px] hover:pl-4 transition-all w-full mb-1">
                <span>
                  <SlLogout />
                </span>
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SideBar;
