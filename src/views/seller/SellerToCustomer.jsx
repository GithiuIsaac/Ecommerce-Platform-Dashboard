import { useEffect, useRef, useState } from "react";
import { IoMdCloseCircle, IoMdSend } from "react-icons/io";
import { FaList } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  get_customer_messages,
  get_customers,
  messageClear,
  send_message,
  updateMessage,
} from "../../store/Reducers/chatReducer";
import { Link, useParams } from "react-router-dom";
import { socket } from "../../utils/utils";
import toast from "react-hot-toast";

function SellerToCustomer() {
  const dispatch = useDispatch();

  // Fix scrolling issue with useRef
  const scrollRef = useRef();
  const { userInfo } = useSelector((state) => state.auth);
  const { linkedCustomers, currentCustomer, messages, successMessage } =
    useSelector((state) => state.chat);
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const [receivedMessage, setReceivedMessage] = useState("");
  // const [activeCustomers, setActiveCustomers] = useState([]);

  // Get the customerId from the params
  const { customerId } = useParams();

  useEffect(() => {
    dispatch(get_customers(userInfo._id));
  }, []);

  useEffect(() => {
    if (customerId) {
      dispatch(get_customer_messages(customerId));
    }
  }, [customerId]);

  function sendMessage(e) {
    e.preventDefault();
    if (msg) {
      dispatch(
        send_message({
          // Customer is the receiver
          customerId: customerId,
          customerName: currentCustomer?.name,
          msg,
          sellerId: userInfo._id,
          sellerName: userInfo?.sellerInfo?.seller_name,
          // Seller is the sender
        })
      );
      setMsg("");
    }
  }

  useEffect(() => {
    if (successMessage) {
      socket.emit("send_seller_message", messages[messages.length - 1]);
      dispatch(messageClear());
    }
  }, [successMessage]);

  useEffect(() => {
    // Listen for incoming messages from the server
    socket.on("receive_customer_message", (message) => {
      // console.log(message);
      setReceivedMessage(message);
    });
    // socket.on("active_customers", (allCustomers) => {
    //   // console.log(allCustomers);
    //   setActiveCustomers(allCustomers);
    // });
  }, []);

  useEffect(() => {
    if (receivedMessage) {
      if (
        customerId === receivedMessage.senderId &&
        userInfo._id === receivedMessage.receiverId
      ) {
        dispatch(updateMessage(receivedMessage));
      } else {
        toast.success(receivedMessage.senderName + " sent you a message");
        dispatch(messageClear());
      }
    }
  }, [receivedMessage]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
                <h2>Live Customer Chat</h2>
                <span
                  onClick={() => setShow(!show)}
                  className="block cursor-pointer md:hidden">
                  <IoMdCloseCircle />
                </span>
              </div>
              {linkedCustomers.map((customer, index) => (
                <Link
                  key={index}
                  to={`/seller/dashboard/chat-customer/${customer.userId}`}
                  className={`h-[60px] flex justify-start gap-2 items-center text-white px-2 py-2 rounded-md cursor-pointer ${
                    currentCustomer?._id === customer.userId && "bg-[#8288ed]"
                  }`}>
                  <div className="relative">
                    <img
                      className="w-[38px] h-[38px] border-white border-2 max-w-[38px] p-[2px] rounded-full"
                      src={customer.image || "/images/admin.jpg"}
                    />
                    <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                  </div>
                  <div className="flex justify-center items-start flex-col w-full">
                    <div className="flex justify-between items-center w-full">
                      <h2 className="text-base font-semibold">
                        {customer.name}
                      </h2>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          {customerId ? (
            <div className="w-full md:w-[calc(100%-200px)] md:pl-4">
              <div className="flex justify-between items-center">
                {customerId && (
                  <div className="flex justify-start items-center gap-3">
                    <div className="relative">
                      <img
                        className="w-[45px] h-[45px] border-green-500 border-2 max-w-[45px] p-[2px] rounded-full"
                        src={currentCustomer?.image || "/images/demo.jpg"}
                      />
                      <div className="w-[10px] h-[10px] bg-green-500 rounded-full absolute right-0 bottom-0"></div>
                    </div>
                    <h2 className="text-base text-white font-semibold">
                      {currentCustomer?.name}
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
                  {messages.map((message, index) => {
                    if (customerId === message.senderId) {
                      // Customer messages
                      return (
                        <div
                          key={index}
                          ref={scrollRef}
                          className="w-full flex justify-start items-center">
                          <div className="flex justify-start items-start gap-2 md:px-3 py-2 max-w-full lg:max-w-[85%]">
                            <div className="relative">
                              <img
                                className="w-[38px] h-[38px] border-green-500 border-2 max-w-[38px] p-[3px] rounded-full"
                                // src="/images/admin.jpg"
                                src={
                                  currentCustomer?.image || "/images/demo.jpg"
                                }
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
                          ref={scrollRef}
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
                </div>
              </div>

              {/* Message input form */}
              <form
                onSubmit={sendMessage}
                className="flex gap-3">
                <input
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  id="message"
                  name="message"
                  className="w-full flex justify-between h-[60px] px-2 border border-slate-700 py-[5px] focus:border-blue-500 rounded-md outline-none bg-transparent text-[#d0d2d6]"
                  type="text"
                  placeholder="Send the customer a message"
                />

                <button className="shadow-lg hover:shadow-cyan-500/50 text-semibold w-[75px] h-[60px] rounded-md text-white flex justify-center items-center">
                  <IoMdSend />
                </button>
              </form>
            </div>
          ) : (
            <div className="w-full h-full flex justify-center items-center text-lg font-bold text-white">
              <span>Select Customer to open chat</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SellerToCustomer;
