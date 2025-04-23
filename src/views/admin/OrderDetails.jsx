import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  admin_status_update,
  get_admin_order,
  messageClear,
} from "../../store/Reducers/orderReducer";
import toast from "react-hot-toast";

function OrderDetails() {
  // Grab the orderId using useParams()
  const { orderId } = useParams();
  const dispatch = useDispatch();

  const { currentOrder, errorMessage, successMessage } = useSelector(
    (state) => state.order
  );
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (currentOrder) {
      setStatus(currentOrder.delivery_status);
    }
  }, [currentOrder]);

  // Call the get_admin_order method, and pass in the orderId
  useEffect(() => {
    dispatch(get_admin_order(orderId));
  }, [orderId]);

  function updateStatus(e) {
    setStatus(e.target.value);
    dispatch(
      admin_status_update({ orderId, info: { orderStatus: e.target.value } })
    );
  }

  // Display the response message on the dash
  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
    }
  }, [errorMessage, successMessage]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <div className="flex justify-between items-center p-4">
          <h2 className="font-medium text-xl text-[#d0d2d6] p-3">
            Order Details
          </h2>

          <select
            onChange={updateStatus}
            value={status}
            name="order_status"
            id="order_status"
            className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#475569] border border-slate-700 rounded-md text-[#d0d2d6]">
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="warehouse">Warehouse</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="p-4">
          <div className="flex gap-2 text-lg text-[#d0d2d6]">
            <h2>Order ID: #{currentOrder._id}</h2>
            <span>{currentOrder.order_date}</span>
          </div>

          <div className="flex flex-wrap">
            <div className="w-[30%]">
              <div className="pr-3 text-[#d0d2d6] text-lg">
                <div className="flex flex-col gap-1">
                  <h2 className="pb-2 font-semibold">
                    {currentOrder.shipping_details?.name}
                  </h2>
                  <p>
                    <span className="text-sm">
                      {currentOrder.shipping_details?.address}
                    </span>
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3">
                  <h2>Payment Status: </h2>
                  <span className="text-base">
                    {currentOrder.payment_status}
                  </span>
                </div>
                <span>Price: KES. {currentOrder.order_price}</span>
                {currentOrder.order_products?.map((product, index) => (
                  <div
                    key={index}
                    className="mt-4 p-2 flex flex-col gap-4 bg-[#8288ed] rounded-md">
                    <div className="text-[#d0d2d6]">
                      <div className="flex gap-3 text-md items-center">
                        <img
                          className="w-[50px] h-[50px] rounded-md"
                          src={product.images[0] || "/images/category/1.jpg"}
                        />

                        <div>
                          <h2>{product.product_name}</h2>
                          <p>
                            <span>Brand: </span>
                            <span>{product.brand}</span>
                          </p>
                          <span className="text-lg">
                            Quantity: {product.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-[70%]">
              <div className="pl-3">
                <div className="mt-4 flex flex-col bg-[#8288ed] rounded-md p-4">
                  {currentOrder?.sub_order?.map((subOrder, index) => (
                    <div
                      key={index}
                      className="text-[#d0d2d6] py-4">
                      <div className="flex justify-start items-center gap-3 text-md">
                        <h2>
                          {subOrder.order_products[0]?.seller_name} Order:{" "}
                        </h2>
                        <span>{subOrder.delivery_status}</span>
                      </div>

                      {subOrder.order_products?.map((product, indexi) => (
                        <div
                          key={indexi}
                          className="flex gap-3 py-2 text-md items-center border-b border-gray-300">
                          <img
                            className="w-[50px] h-[50px] rounded-md"
                            src={product.images[0]}
                          />

                          <div>
                            <h2>{product.product_name}</h2>
                            <p>
                              <span>Brand: </span>
                              <span>{product.brand}</span>
                            </p>
                            <span className="text-lg">
                              Quantity: {product.quantity}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
