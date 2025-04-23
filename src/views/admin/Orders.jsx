import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowDownWideShort } from "react-icons/fa6";
import Pagination from "../Pagination";
import Search from "../components/Search";
import { useDispatch, useSelector } from "react-redux";
import { get_admin_orders } from "../../store/Reducers/orderReducer";

function Orders() {
  const dispatch = useDispatch();

  const { orders, totalOrders } = useSelector((state) => state.order);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [perPage, setPerPage] = useState(5);
  const [showOrder, setShowOrder] = useState(false);

  useEffect(() => {
    const obj = {
      perPage: parseInt(perPage),
      page: parseInt(currentPage),
      searchValue,
    };
    dispatch(get_admin_orders(obj));
  }, [perPage, currentPage, searchValue]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <Search
          placeholder="Search Orders"
          setPerPage={setPerPage}
          setSearchValue={setSearchValue}
          searchValue={searchValue}
        />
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

            {orders.map((order, index) => (
              <div
                key={index}
                className="text-[#d0d2d6]">
                <div className="flex justify-between items-start border-b border-slate-700">
                  <div className="py-3 px-2 w-[25%] font-medium whitespace-nowrap">
                    #{order._id}
                  </div>
                  <div className="py-3 w-[13%] font-medium">
                    KES. {order.order_price}
                  </div>
                  <div className="py-3 w-[18%] font-medium">
                    {order.payment_status}
                  </div>
                  <div className="py-3 w-[18%] font-medium">
                    {order.delivery_status}
                  </div>
                  <div className="py-3 w-[18%] font-medium">
                    <Link to={`/admin/dashboard/order-details/${order._id}`}>
                      View
                    </Link>
                  </div>
                  <div
                    // onClick={(e) => setShowOrder(!showOrder)}
                    onClick={(e) => setShowOrder(order._id)}
                    className="py-3 w-[8%] font-medium cursor-pointer">
                    <FaArrowDownWideShort />
                  </div>
                </div>

                {/* More Order Info */}
                <div
                  // className={
                  //   showOrder
                  //     ? "block border-b border-slate-700 bg-[#8288ed]"
                  //     : "hidden"
                  // }
                  className={
                    showOrder === order._id
                      ? "block border-b border-slate-700 bg-[#8288ed]"
                      : "hidden"
                  }>
                  {order.sub_order.map((subOrder, index) => (
                    <div
                      key={index}
                      className="flex justify-start items-start border-b border-slate-700">
                      <div className="py-3 pl-6 w-[25%] font-medium whitespace-nowrap">
                        #{subOrder._id}
                      </div>
                      <div className="py-3 w-[13%] font-medium">
                        KES. {subOrder.order_price}
                      </div>
                      <div className="py-3 w-[18%] font-medium">
                        {subOrder.payment_status}
                      </div>
                      <div className="py-3 w-[18%] font-medium">
                        {subOrder.delivery_status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination  */}
        {totalOrders <= perPage ? (
          <div className="w-full flex justify-end mt-4 bottom-4 right-4">
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={totalOrders}
              perPage={perPage}
              showItem={4}
            />
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default Orders;
