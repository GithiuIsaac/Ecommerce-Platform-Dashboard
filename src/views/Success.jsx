import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  enable_payment_account,
  messageClear,
} from "../store/Reducers/sellerReducer";
import { FadeLoader } from "react-spinners";
import errorImage from "../assets/images/error.png";
import successImage from "../assets/images/success.png";

function Success() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { successMessage, errorMessage, loader } = useSelector(
    (state) => state.seller
  );
  const [queryParams] = useSearchParams();
  const activeCode = queryParams.get("activeCode");
  console.log("Active code: ", activeCode);

  // const urlParams = new URLSearchParams(window.location.search);
  // console.log("URL params: ", urlParams);

  useEffect(() => {
    if (activeCode) {
      dispatch(enable_payment_account(activeCode));
    }
  }, [activeCode]);

  function redirectHome() {
    dispatch(messageClear());
    navigate("/");
  }

  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-4">
      {loader ? (
        <FadeLoader />
      ) : errorMessage ? (
        <div>
          <img src={errorImage} />
          <button
            onClick={redirectHome}
            className="px-5 py-2 bg-green-700 rounded-md text-white">
            Back to Dashboard
          </button>
        </div>
      ) : (
        successMessage && (
          <div>
            <img src={successImage} />
            <h1>Success</h1>
            <p>Your payment account has been enabled successfully.</p>
            <button
              onClick={redirectHome}
              className="px-5 py-2 bg-green-700 rounded-md text-white">
              Back to Dashboard
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default Success;
