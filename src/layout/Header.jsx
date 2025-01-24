import { FaList } from "react-icons/fa";

function Header({ showSidebar, setShowSidebar }) {
  return (
    <header>
      <div className="fixed top-0 left-0 w-full py-5 px-1 lg:px-2 z-40">
        <div className="ml-0 lg:ml-[260px] rounded-md h-[65px] flex justify-between items-center bg-[#b5b8ef] px-5 transition-all">
          <h1>Header Section</h1>
          <div
            onClick={() => setShowSidebar(!showSidebar)}
            className="w-[35px] flex lg:hidden h-[35px] rounded-sm bg-indigo-500 shadow-lg hover:shadow-indigo-500/50 justify-center items-center cursor-pointer">
            <span>
              <FaList />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
