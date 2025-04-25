import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { enable_payment_account } from "../store/Reducers/sellerReducer";

function Success() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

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

  return (
    <div>
      <h1>Success</h1>
      <p>Your payment account has been connected successfully.</p>
    </div>
  );
}

export default Success;
