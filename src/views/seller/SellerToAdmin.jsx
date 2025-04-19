import { useEffect, useState } from "react";
import { IoMdSend } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import {
  get_admin_messages,
  get_seller_messages,
  send_admin_message,
} from "../../store/Reducers/chatReducer";

function SellerToAdmin() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { sellerAdminMessages, activeAdmin, successMessage } = useSelector(
    (state) => state.chat
  );
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (userInfo?._id && userInfo?.role === "seller") {
      dispatch(get_admin_messages(userInfo._id));
    }
  }, [userInfo]);

  useEffect(() => {
    dispatch(get_seller_messages());
  }, []);

  function sendMessage(e) {
    e.preventDefault();
    // console.log(msg);
    if (msg) {
      dispatch(
        send_admin_message({
          senderId: userInfo._id,
          senderName: userInfo.sellerInfo?.seller_name,
          receiverId: "",
          msg,
          receiverName: "Admin", // Admin is the only receiver
        })
      );
      setMsg("");
    }
  }

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md h-[calc(100vh-140px)]">
        <div className="flex w-full h-full relative">
          <div className="w-full md:pl-4">
            <div className="flex justify-between items-center">
              <div className="flex justify-start items-center gap-3">
                <div className="relative">
                  <img
                    className="w-[45px] h-[45px] border-green-500 border-2 max-w-[45px] p-[2px] rounded-full"
                    src="/images/demo.jpg"
                  />
                  <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                </div>
                <h2 className="text-base text-white font-semibold">
                  Darware Systems Support
                </h2>
              </div>
            </div>

            {/* Messages Chat Area */}
            <div className="py-4">
              <div className="bg-[#475569] h-[calc(95vh-290px)] rounded-md p-3 overflow-y-auto">
                {sellerAdminMessages.map((message, index) => {
                  if (message.receiverId === userInfo?._id) {
                    // Admin messages
                    return (
                      <div
                        key={index}
                        className="w-full flex justify-start items-center">
                        <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                          <div className="relative">
                            <img
                              className="w-[38px] h-[38px] border-green-500 border-2 max-w-[38px] p-[3px] rounded-full"
                              src="/images/admin.jpg"
                            />
                            <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                          </div>
                          <div className="flex justify-center items-start flex-col w-full bg-blue-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                            <span>{message.message}</span>
                          </div>
                        </div>
                      </div>
                    );
                  } else {
                    // Seller messages
                    return (
                      <div
                        key={index}
                        className="w-full flex justify-end items-center">
                        <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                          <div className="flex justify-center items-start flex-col w-full bg-red-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                            <span>{message.message}</span>
                          </div>

                          <div className="relative">
                            <img
                              className="w-[38px] h-[38px] border-red-500 border-2 max-w-[38px] p-[3px] rounded-full"
                              src="/images/admin.jpg"
                            />
                            <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}

                {/* <div className="w-full flex justify-end items-center">
                  <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                    <div className="flex justify-center items-start flex-col w-full bg-red-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                      <span>I am good, how are you?</span>
                    </div>

                    <div className="relative">
                      <img
                        className="w-[38px] h-[38px] border-red-500 border-2 max-w-[38px] p-[3px] rounded-full"
                        src="/images/admin.jpg"
                      />
                      <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                    </div>
                  </div>
                </div>

                <div className="w-full flex justify-start items-center">
                  <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                    <div className="relative">
                      <img
                        className="w-[38px] h-[38px] border-green-500 border-2 max-w-[38px] p-[3px] rounded-full"
                        src="/images/admin.jpg"
                      />
                      <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                    </div>
                    <div className="flex justify-center items-start flex-col w-full bg-blue-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                      <span>I am also good</span>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>

            {/* Message input form */}
            <form
              onSubmit={sendMessage}
              className="flex gap-3">
              <input
                id="message"
                name="message"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                className="w-full flex justify-between h-[60px] px-2 border border-slate-700 py-[5px] focus:border-blue-500 rounded-md outline-none bg-transparent text-[#d0d2d6]"
                type="text"
                placeholder="Send the admin a message"
              />
              <button className="shadow-lg hover:shadow-cyan-500/50 text-semibold w-[75px] h-[60px] rounded-md text-white flex justify-center items-center">
                <IoMdSend />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellerToAdmin;
