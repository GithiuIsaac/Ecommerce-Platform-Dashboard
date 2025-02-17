import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaEye } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import Search from "../components/Search";
import { get_seller_requests } from "../../store/Reducers/sellerReducer";

function SellerRequests() {
  const dispatch = useDispatch();
  const { sellers, totalSellers } = useSelector((state) => state.seller);

  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    dispatch(
      get_seller_requests({
        perPage: parseInt(perPage),
        page: parseInt(currentPage),
        searchValue,
      })
    );
  }, [searchValue, currentPage, perPage]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] pb-5">
          Manage Seller Requests
        </h2>
        <Search
          placeholder="Search Seller Requests"
          setPerPage={setPerPage}
          setSearchValue={setSearchValue}
          searchValue={searchValue}
        />

        {/* Sellers Table Section */}
        <div className="relative overflow-x-auto">
          <table className="w-full text-sm text-left text-[#d0d2d6]">
            <thead className="text-sm text-[#d0d2d6] uppercase border-b border-slate-700">
              <tr>
                <th
                  scope="col"
                  className="py-3 px-4">
                  No
                </th>

                <th
                  scope="col"
                  className="py-3 px-4">
                  Name
                </th>

                <th
                  scope="col"
                  className="py-3 px-4">
                  Email
                </th>

                <th
                  scope="col"
                  className="py-3 px-4">
                  Payment Status
                </th>

                <th
                  scope="col"
                  className="py-3 px-4">
                  Current Status
                </th>

                <th
                  scope="col"
                  className="py-3 px-4">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {sellers.map((data, index) => (
                <tr
                  className="border-b border-slate-700"
                  key={index}>
                  {/* Number column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    {index + 1}
                  </td>

                  {/* Name column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    {data.name}
                  </td>

                  {/* Email column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    {data.email}
                  </td>

                  {/* Payment Status column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    {data.paymentAccount}
                  </td>

                  {/* Status column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    {data.status}
                  </td>

                  {/* Action column */}
                  <td
                    scope="row"
                    className="py-2 px-4 font-medium whitespace-nowrap">
                    <div className="flex justify-start items-center gap-4">
                      <Link
                        // Pass the seller id for the seller
                        to={`/admin/dashboard/seller-details/${data._id}`}
                        className="p-[6px] bg-green-500 rounded hover:shadow-lg hover:shadow-green-500/50">
                        <FaEye />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination  */}
        <div className="w-full flex justify-end mt-4 bottom-4 right-4">
          <Pagination
            pageNumber={currentPage}
            setPageNumber={setCurrentPage}
            totalItem={50}
            perPage={perPage}
            showItem={3}
          />
        </div>
      </div>
    </div>
  );
}

export default SellerRequests;
