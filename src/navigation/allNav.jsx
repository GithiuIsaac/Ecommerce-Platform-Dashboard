import { AiOutlineShoppingCart } from "react-icons/ai";
import { BiSolidCategoryAlt, BiSolidDiscount } from "react-icons/bi";
import { FaUserCog, FaUsers } from "react-icons/fa";
import { FaCodePullRequest } from "react-icons/fa6";
import { IoMdChatbubbles } from "react-icons/io";
import {
  MdChatBubble,
  MdLibraryAdd,
  MdPayment,
  MdViewList,
} from "react-icons/md";
import { RxDashboard } from "react-icons/rx";
import { CgProfile } from "react-icons/cg";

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
  {
    id: 10,
    title: "Dashboard",
    icon: <RxDashboard />,
    role: "seller",
    path: "/seller/dashboard",
  },
  {
    id: 11,
    title: "Add Product",
    icon: <MdLibraryAdd />,
    role: "seller",
    path: "/seller/dashboard/add-product",
  },
  {
    id: 12,
    title: "All Products",
    icon: <MdViewList />,
    role: "seller",
    path: "/seller/dashboard/products",
  },
  {
    id: 13,
    title: "Discount Products",
    icon: <BiSolidDiscount />,
    role: "seller",
    path: "/seller/dashboard/discount-product",
  },
  {
    id: 14,
    title: "Orders",
    icon: <AiOutlineShoppingCart />,
    role: "seller",
    path: "/seller/dashboard/orders",
  },
  {
    id: 15,
    title: "Payments",
    icon: <MdPayment />,
    role: "seller",
    path: "/seller/dashboard/payments",
  },
  {
    id: 16,
    title: "Customer Chat",
    icon: <IoMdChatbubbles />,
    role: "seller",
    path: "/seller/dashboard/chat-customer",
  },
  {
    id: 17,
    title: "Support Chat",
    icon: <MdChatBubble />,
    role: "seller",
    path: "/seller/dashboard/chat-support",
  },
  {
    id: 18,
    title: "Profile",
    icon: <CgProfile />,
    role: "seller",
    path: "/seller/dashboard/profile",
  },
];
