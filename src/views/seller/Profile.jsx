import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaImage } from "react-icons/fa";
import { FadeLoader } from "react-spinners";
import toast from "react-hot-toast";
import {
  add_profile_image,
  messageClear,
  add_user_profile,
  change_password,
} from "../../store/Reducers/authReducer";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";
import { connect_payment_account } from "../../store/Reducers/sellerReducer";

function Profile() {
  const dispatch = useDispatch();

  // Load the userInfo from the auth state
  const { userInfo, loader, successMessage, errorMessage } = useSelector(
    (state) => state.auth
  );

  const [state, setState] = useState({
    location: "",
    town: "",
    seller_name: "",
  });

  // Handle the image
  function addImage(e) {
    if (e.target.files.length > 0) {
      console.log(e.target.files[0]);
      const formData = new FormData();
      formData.append("image", e.target.files[0]);
      dispatch(add_profile_image(formData));
    }
  }

  // Input seller info
  function handleInput(e) {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  }

  // Display the response message on the dash, and if successful,
  // clear the form fields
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

  function addUserInfo(e) {
    e.preventDefault();
    dispatch(add_user_profile(state));
  }

  // Change password functionality
  const [pwdData, setPwdData] = useState({
    seller_email: "",
    current_password: "",
    new_password: "",
  });

  function handlePwdInput(e) {
    setPwdData({
      ...pwdData,
      [e.target.name]: e.target.value,
    });
  }

  function updatePassword(e) {
    e.preventDefault();
    dispatch(change_password(pwdData));
  }

  return (
    <div className="px-2 lg:px-7 py-5">
      <div className="w-full flex flex-wrap">
        <div className="w-full md:w-6/12">
          <div className="w-full p-4 bg-[#6a5fdf] rounded-md text-[#d0d2d6]">
            <div className="flex justify-center items-center py-3 rounded-md">
              {userInfo?.image ? (
                <label
                  htmlFor="img"
                  className="h-[150px] w-[200px] relative p-3 cursor-pointer overflow-hidden rounded-md">
                  <img src={userInfo.image} />
                  {loader && (
                    <div className="bg-slate-600 absolute left-0 top-0 w-full h-full opacity-70 flex justify-center items-center z-20 rounded-md">
                      <span className="rounded-md">
                        <FadeLoader />
                      </span>
                    </div>
                  )}
                </label>
              ) : (
                <label
                  className="flex justify-center items-center flex-col h-[150px] w-[200px] cursor-pointer border border-dashed hover:border-red-500 border-[#d0d2d6] relative rounded-md"
                  htmlFor="img">
                  <span className="rounded-md">
                    <FaImage />
                  </span>
                  <span>Upload Image</span>
                  {loader && (
                    <div className="bg-slate-600 absolute left-0 top-0 w-full h-full opacity-70 flex justify-center items-center z-20 rounded-md">
                      <span>
                        <FadeLoader />
                      </span>
                    </div>
                  )}
                </label>
              )}
              <input
                onChange={addImage}
                type="file"
                className="hidden rounded-md"
                id="img"
              />
            </div>
            <div className="px-0 md:px-5 py-2">
              <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-slate-800 rounded-md relative">
                <span className="bg-amber-500 p-2 text-white rounded hover:shadow-lg hover:shadow-yellow-500/50 absolute right-2 top-2 cursor-pointer">
                  <FaEdit />
                </span>
                <div className="flex gap-2">
                  <span>Name:</span>
                  <span>{userInfo.name}</span>
                </div>
                <div className="flex gap-2">
                  <span>Email:</span>
                  <span>{userInfo.email}</span>
                </div>
                <div className="flex gap-2">
                  <span>Role:</span>
                  <span>{userInfo.role}</span>
                </div>
                <div className="flex gap-1">
                  <span className="py-1 pr-1">Status:</span>
                  {userInfo.status === "active" ? (
                    <span className="bg-green-500 text-white cursor-pointer font-normal p-1 rounded-md">
                      {/* {userInfo.status} */}
                      Active
                    </span>
                  ) : (
                    <span className="bg-gray-500 text-white cursor-pointer font-normal p-1 rounded-md">
                      {/* {userInfo.status} */}
                      Inactive - Click to enable
                    </span>
                  )}
                </div>
                <div className="flex gap-1">
                  <span className="py-1 pr-1">Payment Account:</span>
                  {userInfo.paymentAccount === "active" ? (
                    <span className="bg-green-500 text-white cursor-pointer font-normal p-1 rounded-md">
                      Active
                    </span>
                  ) : (
                    <span
                      onClick={() => dispatch(connect_payment_account())}
                      className="bg-blue-500 text-white cursor-pointer font-normal p-1 rounded-md">
                      Enable
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="px-0 md:px-5 py-2">
              {!userInfo?.sellerInfo ? (
                <form onSubmit={addUserInfo}>
                  <div className="flex flex-col w-full gap-1 mb-2">
                    <label htmlFor="seller_name">Seller Name</label>
                    <input
                      onChange={handleInput}
                      value={state.seller_name}
                      className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                      type="text"
                      name="seller_name"
                      id="seller_name"
                      placeholder="Seller Name"
                    />
                  </div>

                  <div className="flex flex-col w-full gap-1 mb-2">
                    <label htmlFor="location">Location</label>
                    <input
                      onChange={handleInput}
                      value={state.location}
                      className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                      type="text"
                      name="location"
                      id="location"
                      placeholder="Location"
                    />
                  </div>

                  <div className="flex flex-col w-full gap-1 mb-2">
                    <label htmlFor="town">Town</label>
                    <input
                      onChange={handleInput}
                      value={state.town}
                      className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                      type="text"
                      name="town"
                      id="town"
                      placeholder="Town"
                    />
                  </div>
                  <div className="flex">
                    <button
                      disabled={loader ? true : false}
                      className="bg-red-500 w-[300px] hover:shadow-red-500/40 hover:shadow-md text-white rounded-md px-7 py-2 my-2">
                      {loader ? (
                        <PropagateLoader
                          cssOverride={overrideStyle}
                          color="#fff"
                        />
                      ) : (
                        "Save Changes"
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-slate-800 rounded-md relative">
                  <span className="bg-amber-500 p-2 text-white rounded hover:shadow-lg hover:shadow-yellow-500/50 absolute right-2 top-2 cursor-pointer">
                    <FaEdit />
                  </span>
                  <div className="flex gap-2">
                    <span>Seller Name:</span>
                    <span>{userInfo.sellerInfo?.seller_name}</span>
                  </div>
                  <div className="flex gap-2">
                    <span>Location:</span>
                    <span>{userInfo.sellerInfo?.location}</span>
                  </div>
                  <div className="flex gap-2">
                    <span>Town:</span>
                    <span>{userInfo.sellerInfo?.town}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="w-full md:w-6/12">
          <div className="w-full pl-0 md:pl-7 mt-6 md:mt-0">
            <div className="bg-[#6a5fdf] rounded-md text-[#d0d2d6] p-4">
              <h1 className="text-[#d0d2d6] text-lg mb-3 font-semibold">
                Change Password
              </h1>
              <form onSubmit={updatePassword}>
                <div className="flex flex-col w-full gap-1 mb-2">
                  <label htmlFor="seller_email">Email</label>
                  <input
                    onChange={handlePwdInput}
                    value={pwdData.seller_email}
                    className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                    type="text"
                    name="seller_email"
                    id="seller_email"
                    placeholder="Seller Email"
                    required
                  />
                </div>

                <div className="flex flex-col w-full gap-1 mb-2">
                  <label htmlFor="current_password">Current Password</label>
                  <input
                    onChange={handlePwdInput}
                    value={pwdData.current_password}
                    className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                    type="password"
                    name="current_password"
                    id="current_password"
                    placeholder="Current Password"
                    required
                  />
                </div>

                <div className="flex flex-col w-full gap-1 mb-2">
                  <label htmlFor="new_password">New Password</label>
                  <input
                    onChange={handlePwdInput}
                    value={pwdData.new_password}
                    className="px-4 py-2 focus:border-indigo-200 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                    type="password"
                    name="new_password"
                    id="new_password"
                    placeholder="New Password"
                    required
                  />
                </div>
                <div className="flex">
                  <button
                    disabled={loader}
                    className="bg-red-500 hover:shadow-red-500/40 hover:shadow-md text-white rounded-md px-7 py-2 my-2 w-[75%]">
                    {loader ? (
                      <PropagateLoader
                        cssOverride={overrideStyle}
                        color="#fff"
                      />
                    ) : (
                      "Change Password"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
