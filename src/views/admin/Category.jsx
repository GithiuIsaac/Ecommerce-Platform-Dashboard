import { useState } from "react";
import { RiEditBoxLine } from "react-icons/ri";
import { MdOutlineDeleteForever } from "react-icons/md";

import { Link } from "react-router-dom";
import Pagination from "../Pagination";

function Category() {
  const [perPage, setPerPage] = useState(5);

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
                      Category Image
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-4">
                      Category Name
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
                        className="py-3 px-4 font-medium whitespace-nowrap">
                        {data}
                      </td>
                      <td
                        scope="row"
                        className="py-3 px-4 font-medium whitespace-nowrap">
                        Image
                      </td>
                      <td
                        scope="row"
                        className="py-3 px-4 font-medium whitespace-nowrap">
                        Sports
                      </td>
                      <td
                        scope="row"
                        className="py-3 px-4 font-medium whitespace-nowrap">
                        <RiEditBoxLine />
                        <MdOutlineDeleteForever />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Add New Category Section */}
        <div className="w-full lg:w-5/12 lg:pl-2">
          <div className="w-full bg-[#6a5fdf] p-4 rounded-md text-[#d0d2d6]">
            <div className="flex justify-center items-center">
              <h2 className="font-semibold text-lg text-[#d0d2d6] pb-0">
                Add Category
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;
