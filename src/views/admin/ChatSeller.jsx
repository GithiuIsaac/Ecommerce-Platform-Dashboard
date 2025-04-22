import { useEffect, useRef, useState } from "react";
import { IoMdCloseCircle, IoMdSend } from "react-icons/io";
import { FaList } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  get_admin_messages,
  get_sellers,
  messageClear,
  send_admin_message,
  updateAdminMessage,
} from "../../store/Reducers/chatReducer";
import { Link, useParams } from "react-router-dom";
import { socket } from "../../utils/utils";
import toast from "react-hot-toast";

function ChatSeller() {
  const dispatch = useDispatch();

  // Configure scrolling with useRef()
  const scrollRef = useRef();
  const [show, setShow] = useState(false);
  const {
    sellers,
    currentSeller,
    activeSellers,
    sellerAdminMessages,
    successMessage,
  } = useSelector((state) => state.chat);
  const [msg, setMsg] = useState("");
  const [receivedMessage, setReceivedMessage] = useState("");

  useEffect(() => {
    dispatch(get_sellers());
  }, [dispatch]);

  // Get the sellerId from params
  const { sellerId } = useParams();

  function sendMessage(e) {
    e.preventDefault();
    // console.log(msg);
    if (msg) {
      dispatch(
        send_admin_message({
          senderId: "", // Admin is the only sender
          receiverId: sellerId,
          msg,
          senderName: "Admin",
          receiverName: currentSeller?.sellerInfo?.seller_name,
        })
      );
      setMsg("");
    }
  }

  useEffect(() => {
    if (sellerId) {
      dispatch(get_admin_messages(sellerId));
    }
  }, [sellerId]);

  // Pass the latest message to the socket connection
  // Implement the send_admin_message method in the backend
  useEffect(() => {
    if (successMessage) {
      socket.emit(
        "send_admin_message",
        sellerAdminMessages[sellerAdminMessages.length - 1]
      );
      dispatch(messageClear());
    }
  }, [successMessage]);

  useEffect(() => {
    // Listen for incoming messages from the server
    socket.on("receive_seller_message", (message) => {
      setReceivedMessage(message);
    });
  });

  useEffect(() => {
    if (receivedMessage) {
      if (
        sellerId === receivedMessage.senderId &&
        receivedMessage.receiverId === ""
      ) {
        dispatch(updateAdminMessage(receivedMessage));
      } else {
        toast.success(receivedMessage.senderName + " sent you a message");
        dispatch(messageClear());
      }
    }
  }, [receivedMessage]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sellerAdminMessages]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md h-[calc(100vh-140px)]">
        <div className="flex w-full h-full relative">
          <div
            className={`w-[280px] h-full absolute z-10 ${
              show ? "-left-[16px]" : "-left-[336px]"
            } md:left-0 md:relative transition-all`}>
            <div className="w-full h-[calc(100vh-177px)] bg-[#9e97e9] md:bg-transparent overflow-y-auto">
              <div className="flex text-xl justify-between items-center p-4 md:p-0 md:px-3 md:pb-3 text-white">
                <h2>Live Seller Chat</h2>
                <span
                  onClick={() => setShow(!show)}
                  className="block cursor-pointer md:hidden">
                  <IoMdCloseCircle />
                </span>
              </div>

              {sellers.map((seller, index) => (
                <Link
                  key={index}
                  to={`/admin/dashboard/chat-seller/${seller?._id}`}
                  className={`h-[60px] flex justify-start gap-2 items-center text-white px-2 py-2 rounded-md cursor-pointer ${
                    sellerId === seller?._id && "bg-[#8288ed]"
                  }`}>
                  <div className="relative">
                    <img
                      className="w-[38px] h-[38px] border-white border-2 max-w-[38px] p-[2px] rounded-full"
                      src={seller.image || "/images/admin.jpg"}
                    />
                    {activeSellers?.some((s) => s.sellerId === seller?._id) && (
                      <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                    )}
                  </div>
                  <div className="flex justify-center items-start flex-col w-full">
                    <div className="flex justify-between items-center w-full">
                      <h2 className="text-base font-semibold">
                        {seller?.sellerInfo?.seller_name}
                      </h2>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {sellerId ? (
            <div className="w-full md:w-[calc(100%-200px)] md:pl-4">
              <div className="flex justify-between items-center">
                {sellerId && (
                  <div className="flex justify-start items-center gap-3">
                    <div className="relative">
                      <img
                        className="w-[45px] h-[45px] border-green-500 border-2 max-w-[45px] p-[2px] rounded-full"
                        src={currentSeller?.image || "/images/demo.jpg"}
                      />
                      <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                    </div>
                    <h2 className="text-base text-white font-semibold">
                      {currentSeller?.sellerInfo?.seller_name}
                    </h2>
                  </div>
                )}

                <div
                  onClick={() => setShow(!show)}
                  className="w-[35px] flex md:hidden h-[35px] rounded-sm bg-blue-500 shadow-lg hover:shadow-blue-500/50 justify-center cursor-pointer items-center text-white">
                  <span>
                    <FaList />
                  </span>
                </div>
              </div>

              {/* Messages Chat Area */}
              <div className="py-4">
                <div className="bg-[#475569] h-[calc(95vh-290px)] rounded-md p-3 overflow-y-auto">
                  {sellerAdminMessages.map((message, index) => {
                    if (sellerId === message.senderId) {
                      // Seller messages
                      return (
                        <div
                          key={index}
                          ref={scrollRef}
                          className="w-full flex justify-start items-center">
                          <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                            <div className="relative">
                              <img
                                className="w-[38px] h-[38px] border-green-500 border-2 max-w-[38px] p-[3px] rounded-full"
                                src={
                                  currentSeller?.image || "/images/admin.jpg"
                                }
                              />
                              <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                            </div>
                            <div className="flex justify-center items-start flex-col w-full bg-blue-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                              <span>{message.message}</span>
                              {/* <span>How are you?</span> */}
                            </div>
                          </div>
                        </div>
                      );
                    } else {
                      // Admin messages
                      return (
                        <div
                          key={index}
                          ref={scrollRef}
                          className="w-full flex justify-end items-center">
                          <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                            <div className="flex justify-center items-start flex-col w-full bg-red-500 shadow-lg shadow-blue-500/50 text-white py-1 px-2 rounded-sm">
                              <span>{message.message}</span>
                              {/* <span>I am good, how are you?</span> */}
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
                  placeholder="Send the seller a message"
                />
                <button className="shadow-lg hover:shadow-cyan-500/50 text-semibold w-[75px] h-[60px] rounded-md text-white flex justify-center items-center">
                  <IoMdSend />
                </button>
              </form>
            </div>
          ) : (
            <div className="w-full h-full flex justify-center items-center text-lg font-bold text-white">
              <span>Select a seller to chat</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatSeller;
