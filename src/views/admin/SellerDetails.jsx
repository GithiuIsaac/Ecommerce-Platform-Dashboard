import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  get_seller,
  update_seller_status,
  messageClear,
} from "../../store/Reducers/sellerReducer";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";

function SellerDetails() {
  // Grab the sellerId from the params
  const { sellerId } = useParams();

  const dispatch = useDispatch();

  // Retrieve the seller details and store them in the seller state store
  useEffect(() => {
    console.log("Retrieving seller info:", sellerId);
    dispatch(get_seller(sellerId));
  }, [dispatch, sellerId]);

  // Retrieve the seller from the seller state store
  const { seller, loader, errorMessage, successMessage } = useSelector(
    (state) => state.seller
  );

  const [status, setStatus] = useState("");

  // Toggle seller between active and inactive
  function toggleSeller(e) {
    e.preventDefault();
    dispatch(update_seller_status({ sellerId, status }));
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
  }, [dispatch, errorMessage, successMessage]);

  // Update the status of the seller
  useEffect(() => {
    if (seller) {
      setStatus(seller.status);
    }
  }, [seller]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] p-3">
          Seller Details
        </h2>

        <div className="w-full flex flex-wrap text-[#d0d2d6]">
          <div className="w-0.5/12 flex items-center p-3 justify-center"></div>
          <div className="w-2/12 flex items-center p-3 mr-3">
            <div>
              {!seller?.image ? (
                <img
                  className="w-full h-[230px] rounded-md"
                  src="/images/demo.jpg"
                />
              ) : (
                <span>Image Not Uploaded</span>
              )}
            </div>
          </div>

          <div className="w-4/12 px-3">
            <div className="px-0 md:px-5 py-0">
              <div className="py-1 text-lg">
                <h2>Seller Info</h2>
              </div>
              <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-[#9e97e9] rounded-md">
                <div className="flex gap-2 font-bold text-black">
                  <span>Name: </span>
                  <span>{seller?.name}</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Email: </span>
                  <span>{seller?.email}</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Role: </span>
                  <span>{seller?.role}</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Status: </span>
                  <span>{status}</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Payment Status: </span>
                  <span>{seller?.paymentAccount}</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Location: </span>
                  {seller?.sellerInfo && (
                    <span>
                      {seller.sellerInfo.location}, {seller.sellerInfo.town}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="w-4/12 px-3">
            <div className="px-0 md:px-5 py-0">
              <div className="py-1 text-lg">
                <h2>Shop Info</h2>
              </div>
              <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-[#9e97e9] rounded-md">
                <div className="flex gap-2 font-bold text-black">
                  <span>Shop Name: </span>
                  {seller?.sellerInfo && (
                    <span>{seller.sellerInfo.seller_name}</span>
                  )}
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Products: </span>
                  <span>50</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Orders: </span>
                  <span>50</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Amount: </span>
                  <span>KES.5000</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Join Date: </span>
                  <span>2023-10-10</span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-0.5/12 flex items-center p-3 justify-center"></div>
        </div>

        <div>
          {/* Admin should be able to enable/disable a seller */}
          <form onSubmit={toggleSeller}>
            <div className="flex gap-4 py-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="px-4 py-2 hover:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                name=""
                id=""
                required>
                <option value="">--Select Status--</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>

              <div className="w-[170px]">
                <button
                  disabled={loader ? true : false}
                  className="bg-red-500 w-full hover:shadow-red-500/40 hover:shadow-md text-white rounded-md px-7 py-2">
                  {loader ? (
                    <PropagateLoader
                      cssOverride={overrideStyle}
                      color="#fff"
                    />
                  ) : (
                    "Submit"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SellerDetails;
