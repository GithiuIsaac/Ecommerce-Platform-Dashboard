import { useState } from "react";
import { RiEditBoxLine } from "react-icons/ri";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";

function Category() {
  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [showOrder, setShowOrder] = useState(false);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="flex flex-wrap w-full">
        <div className="w-full lg:w-7/12 lg:pr-2">
          <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
            <div className="flex justify-between items-center">
              <select
                onChange={(e) => setPerPage(parseInt(e.target.value))}
                className="px-4 py-2 hover:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
              </select>
              <input
                className="px-4 py-2 focus focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                type="text"
                placeholder="Search Categories"></input>
            </div>

            {/* Categories Table Section */}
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
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((data, index) => (
                    <tr key={index}>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        {data}
                      </td>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        <img
                          className="w-[45px] h-[45px]"
                          src={`/images/category/${data}.jpg`}
                        />
                      </td>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        Sports
                      </td>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        <div className="flex justify-start items-center gap-4">
                          <Link className="p-[6px] bg-yellow-500 rounded hover:shadow-lg hover:shadow-yellow-500/50">
                            <RiEditBoxLine />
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

        {/* Add New Category Section */}
        {/* <div className="w-full lg:w-5/12 lg:pl-2 mt-6 lg:mt-0">
          <div className="w-full bg-[#6a5fdf] p-4 rounded-md text-[#d0d2d6]">
            <div className="flex justify-center items-center">
              <h2 className="font-semibold text-lg text-[#d0d2d6] pb-0">
                Add Category
              </h2>
            </div>
          </div>
        </div> */}
        <div
          className={`w-[320px] lg:w-5/12 translate-x-0 lg:relative lg:right-0 fixed ${
            showOrder ? "right-0" : "-right-[340px]"
          } z-20 top-0 transition-all duration-500
        }`}>
          <div className="w-full pl-5">
            <div className="bg-[#6a5fdf] h-screen lg:h-auto px-3 py-2 lg:rounded-md text-[#d0d2d6]">
              <h1 className="text-[#d0d2d6] font-semibold text-xl mb-4 mt-2 w-full text-center">
                Add Category
              </h1>
              <form>
                <div className="flex flex-col w-full gap-1 mt-5 mb-0">
                  <label htmlFor="name">Category Name</label>
                  <input
                    className="px-4 py-2 mt-3 focus:border-indigo-500 focus:bg-white outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-black"
                    type="text"
                    id="category_name"
                    name="category_name"
                    placeholder="Category Name"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;
