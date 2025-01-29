import { AiOutlineShoppingCart } from "react-icons/ai";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { FaUserCog, FaUsers } from "react-icons/fa";
import { FaCodePullRequest } from "react-icons/fa6";
import { IoMdChatbubbles } from "react-icons/io";
import { MdPayment } from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import { SlLogout } from "react-icons/sl";

export const allNav = [
  {
    id: 1,
    title: "Dashboard",
    icon: <RxDashboard />,
    role: "admin",
    path: "/admin/dashboard",
  },
  {
    id: 2,
    title: "Orders",
    icon: <AiOutlineShoppingCart />,
    role: "admin",
    path: "/admin/dashboard/orders",
  },
  {
    id: 3,
    title: "Category",
    icon: <BiSolidCategoryAlt />,
    role: "admin",
    path: "/admin/dashboard/category",
  },
  {
    id: 4,
    title: "Sellers",
    icon: <FaUsers />,
    role: "admin",
    path: "/admin/dashboard/sellers",
  },
  {
    id: 5,
    title: "Payment Requests",
    icon: <MdPayment />,
    role: "admin",
    path: "/admin/dashboard/payment-request",
  },
  {
    id: 6,
    title: "Manage Sellers",
    icon: <FaUserCog />,
    role: "admin",
    path: "/admin/dashboard/manage-sellers",
  },
  {
    id: 7,
    title: "Seller Requests",
    icon: <FaCodePullRequest />,
    role: "admin",
    path: "/admin/dashboard/seller-request",
  },
  {
    id: 8,
    title: "Live Chat",
    icon: <IoMdChatbubbles />,
    role: "admin",
    path: "/admin/dashboard/chat-sellers",
  },
  // {
  //   id: 9,
  //   title: "Logout",
  //   icon: <SlLogout />,
  //   role: "admin",
  //   path: "/admin/dashboard/logout",
  // },
];
