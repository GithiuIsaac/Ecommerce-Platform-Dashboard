import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowDownWideShort } from "react-icons/fa6";
import Pagination from "../Pagination";

function Orders() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [perPage, setPerPage] = useState(5);
  const [showOrder, setShowOrder] = useState(false);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <div className="flex justify-between items-center">
          <select
            onChange={(e) => setPerPage(parseInt(e.target.value))}
            className="px-4 py-2 hover:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
          <input
            className="px-4 py-2 focus focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
            type="text"
            placeholder="Search Orders"></input>
        </div>
        <div className="relative mt-5 overflow-x-auto">
          <div className="w-full text-sm text-left [#d0d2d6]">
            <div className="text-sm text-[#d0d2d6] uppercase border-b border-slate-700">
              <div className="flex justify-between items-center">
                <div className="py-3 w-[25%] font-bold">Order Id</div>
                <div className="py-3 w-[13%] font-bold">Price</div>
                <div className="py-3 w-[18%] font-bold">Payment Status</div>
                <div className="py-3 w-[18%] font-bold">Order Status</div>
                <div className="py-3 w-[18%] font-bold">Action</div>
                <div className="py-3 w-[8%] font-bold">
                  <FaArrowDownWideShort />
                </div>
              </div>
            </div>

            <div className="text-[#d0d2d6]">
              <div className="flex justify-between items-start border-b border-slate-700">
                <div className="py-3 px-2 w-[25%] font-medium whitespace-nowrap">
                  #34344
                </div>
                <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">
                  <Link to="/admin/dashboard/order-details/3">View</Link>
                </div>
                <div
                  onClick={(event) => setShowOrder(!showOrder)}
                  className="py-3 w-[8%] font-medium cursor-pointer">
                  <FaArrowDownWideShort />
                </div>
              </div>

              {/* More Order Info */}
              <div
                className={
                  showOrder
                    ? "block border-b border-slate-700 bg-[#8288ed]"
                    : "hidden"
                }>
                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>

                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>
              </div>
            </div>

            <div className="text-[#d0d2d6]">
              <div className="flex justify-between items-start border-b border-slate-700">
                <div className="py-3 px-2 w-[25%] font-medium whitespace-nowrap">
                  #34344
                </div>
                <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">
                  <Link>View</Link>
                </div>
                <div
                  onClick={(event) => setShowOrder(!showOrder)}
                  className="py-3 w-[8%] font-medium cursor-pointer">
                  <FaArrowDownWideShort />
                </div>
              </div>

              {/* More Order Info */}
              <div
                className={
                  showOrder
                    ? "block border-b border-slate-700 bg-[#8288ed]"
                    : "hidden"
                }>
                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>

                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>
              </div>
            </div>

            <div className="text-[#d0d2d6]">
              <div className="flex justify-between items-start border-b border-slate-700">
                <div className="py-3 px-2 w-[25%] font-medium whitespace-nowrap">
                  #34344
                </div>
                <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">
                  <Link>View</Link>
                </div>
                <div
                  onClick={(event) => setShowOrder(!showOrder)}
                  className="py-3 w-[8%] font-medium cursor-pointer">
                  <FaArrowDownWideShort />
                </div>
              </div>

              {/* More Order Info */}
              <div
                className={
                  showOrder
                    ? "block border-b border-slate-700 bg-[#8288ed]"
                    : "hidden"
                }>
                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>

                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>
              </div>
            </div>

            <div className="text-[#d0d2d6]">
              <div className="flex justify-between items-start border-b border-slate-700">
                <div className="py-3 px-2 w-[25%] font-medium whitespace-nowrap">
                  #34344
                </div>
                <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">Pending</div>
                <div className="py-3 w-[18%] font-medium">
                  <Link>View</Link>
                </div>
                <div
                  onClick={(event) => setShowOrder(!showOrder)}
                  className="py-3 w-[8%] font-medium cursor-pointer">
                  <FaArrowDownWideShort />
                </div>
              </div>

              {/* More Order Info */}
              <div
                className={
                  showOrder
                    ? "block border-b border-slate-700 bg-[#8288ed]"
                    : "hidden"
                }>
                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>

                <div className="flex justify-start items-start border-b border-slate-700">
                  <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                    #34344
                  </div>
                  <div className="py-3 w-[13%] font-medium">KES. 45,000</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                  <div className="py-3 w-[18%] font-medium">Pending</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination  */}
        <div className="w-full flex justify-end mt-4 bottom-4 right-4">
          <Pagination
            pageNumber={currentPage}
            setPageNumber={setCurrentPage}
            totalItem={50}
            perPage={perPage}
            showItem={3}
          />
        </div>
      </div>
    </div>
  );
}

export default Orders;
