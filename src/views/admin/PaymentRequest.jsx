import { forwardRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FixedSizeList as List } from "react-window";
import { get_payment_requests } from "../../store/Reducers/paymentReducer";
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

function PaymentRequest() {
  const dispatch = useDispatch();
  const { successMessage, errorMessage, pendingWithdrawals } = useSelector(
    (state) => state.payment
  );

  useEffect(() => {
    dispatch(get_payment_requests());
  }, []);

  const Row = ({ index, style }) => {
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
        <div className="w-[25%] p-2 whitespace-nowrap">
          <button className="bg-indigo-500 shadow-lg hover:shadow-indigo-500/50 px-3 py-[2px] cursor-pointer text-white rounded-sm text-sm">
            Confirm
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] pb-5">
          Withdrawal Requests
        </h2>

        <div className="w-full">
          <div className="w-full overflow-x-auto">
            <div className="flex bg-[#a7a3de] uppercase text-xs font-bold rounded-md min-w-[340px]">
              <div className="w-[25%] p-2">No</div>
              <div className="w-[25%] p-2">Amount</div>
              <div className="w-[25%] p-2">Status</div>
              <div className="w-[25%] p-2">Date</div>
              <div className="w-[25%] p-2">Action</div>
            </div>

            {
              <List
                style={{ minWidth: "340px" }}
                className="List"
                height={350}
                itemCount={pendingWithdrawals.length}
                itemSize={35}
                outerElementType={outerElementType}>
                {Row}
              </List>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentRequest;
