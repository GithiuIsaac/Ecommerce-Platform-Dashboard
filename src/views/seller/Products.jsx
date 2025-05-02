import { useEffect, useState } from "react";
import { RiEditBoxLine } from "react-icons/ri";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import Search from "../components/Search";
import { FaEye, FaImages } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { get_products } from "../../store/Reducers/productReducer";

function Products() {
  const dispatch = useDispatch();
  // Access the product state store, and retrieve the products
  const { products, totalProducts } = useSelector((state) => state.product);

  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");

  // Retrieve the products and store them in the state store
  useEffect(() => {
    const obj = {
      perPage: parseInt(perPage),
      page: parseInt(currentPage),
      searchValue,
    };
    dispatch(get_products(obj));
  }, [dispatch, searchValue, currentPage, perPage]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] pb-5">
          All Products
        </h2>
        <Search
          placeholder="Search Products"
          setPerPage={setPerPage}
          setSearchValue={setSearchValue}
          searchValue={searchValue}
        />

        {/* Products Table Section */}
        <div className="relative overflow-x-auto mt-5">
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
                  Image
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Name
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Category
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Brand
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Price
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Discount
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Stock
                </th>
                <th
                  scope="col"
                  className="py-3 px-4">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((data, index) => (
                <tr key={index}>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    <img
                      className="w-[45px] h-[45px]"
                      src={data.images[0]}
                    />
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {/* Limit the product name to 15 characters */}
                    {data?.product_name?.slice(0, 15)}...
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {data.category}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {data.brand}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    KES. {data.price}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {/* Condition to check whether there's a discount or not */}
                    {data.discount === 0 ? (
                      <span className="text-red-500">No Discount</span>
                    ) : (
                      <span className="text-green-500">{data.discount}%</span>
                    )}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    {data.stock}
                  </td>
                  <td
                    scope="row"
                    className="py-1 px-4 font-medium whitespace-nowrap">
                    <div className="flex justify-start items-center gap-4">
                      <Link
                        // Pass the product id for the current product
                        to={`/seller/dashboard/edit-product/${data._id}`}
                        className="p-[6px] bg-yellow-500 rounded hover:shadow-lg hover:shadow-yellow-500/50">
                        <RiEditBoxLine />
                      </Link>
                      <Link
                        // Add Banner image for a product
                        to={`/seller/dashboard/add-banner/${data._id}`}
                        className="p-[6px] bg-sky-500 rounded hover:shadow-lg hover:shadow-yellow-500/50">
                        <FaImages />
                      </Link>

                      <Link className="p-[6px] bg-green-500 rounded hover:shadow-lg hover:shadow-green-500/50">
                        <FaEye />
                      </Link>

                      <Link className="p-[6px] bg-red-500 rounded hover:shadow-lg hover:shadow-red-500/50">
                        <MdOutlineDeleteForever />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination  */}
        {/* Add condition to check whether the total number of products is > 5
        If not, do not display the pagination component */}
        {totalProducts <= perPage ? null : (
          <div className="w-full flex justify-end mt-4 bottom-4 right-4">
            <Pagination
              pageNumber={currentPage}
              setPageNumber={setCurrentPage}
              totalItem={50}
              perPage={perPage}
              showItem={3}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
