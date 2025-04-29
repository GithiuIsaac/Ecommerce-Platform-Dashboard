import { MdOutlineCurrencyExchange } from "react-icons/md";
import { forwardRef, useEffect, useState } from "react";
import { FixedSizeList as List } from "react-window";
import { useDispatch, useSelector } from "react-redux";
import {
  get_seller_payment_details,
  messageClear,
  submit_payment_request,
} from "../../store/Reducers/paymentReducer";
import toast from "react-hot-toast";
import moment from "moment";

function handleOnWheel({ deltaY }) {
  console.log("handleOnWheel", deltaY);
}

const outerElementType = forwardRef((props, ref) => (
  <div
    ref={ref}
    onWheel={handleOnWheel}
    {...props}
  />
));

function Payments() {
  const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const {
    pendingWithdrawals,
    successfulWithdrawals,
    totalSalesAmount,
    withdrawnAmount,
    pendingAmount,
    availableAmount,
    successMessage,
    errorMessage,
    loader,
  } = useSelector((state) => state.payment);

  const [amount, setAmount] = useState(0);

  const PendingRow = ({ index, style }) => {
    return (
      <div
        style={style}
        className="flex text-sm text-white font-medium">
        <div className="w-[25%] p-2 whitespace-nowrap">{index + 1}</div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          KES. {pendingWithdrawals[index]?.amount}
        </div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          <span className="py-[1px] px-[5px] bg-slate-300 text-blue-500 rounded-md text-sm">
            {pendingWithdrawals[index]?.request_status}
          </span>
        </div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          {moment(pendingWithdrawals[index]?.createdAt).format("LL")}
        </div>
      </div>
    );
  };

  const SuccessRow = ({ index, style }) => {
    return (
      <div
        style={style}
        className="flex text-sm text-white font-medium">
        <div className="w-[25%] p-2 whitespace-nowrap">{index + 1}</div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          KES. {successfulWithdrawals[index]?.amount}
        </div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          <span className="py-[1px] px-[5px] bg-slate-300 text-blue-500 rounded-md text-sm">
            {successfulWithdrawals[index]?.request_status}
          </span>
        </div>
        <div className="w-[25%] p-2 whitespace-nowrap">
          {moment(successfulWithdrawals[index]?.createdAt).format("LL")}
        </div>
      </div>
    );
  };

  function submitRequest(e) {
    e.preventDefault();
    if (availableAmount - amount > 10) {
      dispatch(submit_payment_request({ amount, sellerId: userInfo._id }));
      setAmount(0);
    } else {
      toast.error(
        `Insufficient balance. You can only withdraw Ksh.${
          availableAmount - 10
        }`
      );
    }
  }

  useEffect(() => {
    dispatch(get_seller_payment_details(userInfo._id));
  }, []);

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
    }
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
  }, [successMessage, errorMessage]);

  return (
    <div className="px-2 md:px-7 py-5">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-7">
        <div className="flex justify-between items-center p-5 bg-[#fae8e8] rounded-md gap-3">
          <div className="flex flex-col justify-start items-start text-[#5c5a5a]">
            <h2 className="text-2xl font-bold">KES. {totalSalesAmount}</h2>
            <span className="text-sm font-medium">Total Sales</span>
          </div>
          <div className="w-[40px] h-[47px] rounded-full bg-[#fa0305] flex justify-center items-center text-xl">
            <MdOutlineCurrencyExchange className="text-[#fae8e8] shadow-lg" />
          </div>
        </div>

        <div className="flex justify-between items-center p-5 bg-[#fde2ff] rounded-md gap-3">
          <div className="flex flex-col justify-start items-start text-[#5c5a5a]">
            <h2 className="text-2xl font-bold">KES. {availableAmount}</h2>
            <span className="text-sm font-medium">Available Amount</span>
          </div>
          <div className="w-[40px] h-[47px] rounded-full bg-[#760077] flex justify-center items-center text-xl">
            <MdOutlineCurrencyExchange className="text-[#fae8e8] shadow-lg" />
          </div>
        </div>

        <div className="flex justify-between items-center p-5 bg-[#e9feea] rounded-md gap-3">
          <div className="flex flex-col justify-start items-start text-[#5c5a5a]">
            <h2 className="text-2xl font-bold">KES. {withdrawnAmount}</h2>
            <span className="text-sm font-medium">Withdrawn Amount</span>
          </div>
          <div className="w-[40px] h-[47px] rounded-full bg-[#038000] flex justify-center items-center text-xl">
            <MdOutlineCurrencyExchange className="text-[#fae8e8] shadow-lg" />
          </div>
        </div>

        <div className="flex justify-between items-center p-5 bg-[#ecebff] rounded-md gap-3">
          <div className="flex flex-col justify-start items-start text-[#5c5a5a]">
            <h2 className="text-2xl font-bold">KES. {pendingAmount}</h2>
            <span className="text-sm font-medium">Pending Amount</span>
          </div>
          <div className="w-[40px] h-[47px] rounded-full bg-[#0200f8] flex justify-center items-center text-xl">
            <MdOutlineCurrencyExchange className="text-[#fae8e8] shadow-lg" />
          </div>
        </div>
      </div>

      {/* Withdrawal Requests Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-7 pb-4 mt-7">
        <div className="bg-[#6a5fdf] text-[#d0d2d6] rounded-md p-5">
          <h2 className="font-semibold text-lg text-[#d0d2d6] pb-0">
            Withdrawal Request
          </h2>
          <div className="pt-5">
            <form onSubmit={submitRequest}>
              <div className="flex gap-4 flex-nowrap">
                <input
                  onChange={(e) => setAmount(e.target.value)}
                  value={amount}
                  name="amount"
                  type="number"
                  min="0"
                  className="px-3 py-2 focus md:w-[85%] focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  placeholder="Enter Withdrawal Amount in KES"
                />
                <button
                  disabled={loader}
                  className="bg-red-500 hover:shadow-red-500/40 hover:shadow-md text-white rounded-md px-6 py-2">
                  {loader ? "Processing..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
          <div className="pt-5">
            <h2 className="font-semibold text-lg text-[#d0d2d6] pb-0">
              Pending Requests
            </h2>

            <div className="w-full overflow-x-auto">
              <div className="flex bg-[#a7a3de] uppercase text-xs font-bold rounded-md min-w-[340px]">
                <div className="w-[25%] p-2">No</div>
                <div className="w-[25%] p-2">Amount</div>
                <div className="w-[25%] p-2">Status</div>
                <div className="w-[25%] p-2">Date</div>
              </div>

              {
                <List
                  style={{ minWidth: "340px" }}
                  className="List"
                  height={350}
                  itemCount={pendingWithdrawals.length}
                  itemSize={35}
                  outerElementType={outerElementType}>
                  {PendingRow}
                </List>
              }
            </div>
          </div>
        </div>

        {/* Successful Withdrawals Section */}
        <div className="bg-[#6a5fdf] text-[#d0d2d6] rounded-md p-5">
          <h2 className="font-semibold text-lg text-[#d0d2d6] pb-5">
            Successful Withdrawals
          </h2>
          <div className="w-full overflow-x-auto">
            <div className="flex bg-[#a7a3de] uppercase text-xs font-bold rounded-md min-w-[340px]">
              <div className="w-[25%] p-2">No</div>
              <div className="w-[25%] p-2">Amount</div>
              <div className="w-[25%] p-2">Status</div>
              <div className="w-[25%] p-2">Date</div>
            </div>

            {
              <List
                style={{ minWidth: "340px" }}
                className="List"
                height={350}
                itemCount={successfulWithdrawals.length}
                itemSize={35}
                outerElementType={outerElementType}>
                {SuccessRow}
              </List>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payments;
