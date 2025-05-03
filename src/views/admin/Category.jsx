import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { RiEditBoxLine } from "react-icons/ri";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { FaImage } from "react-icons/fa6";
import { IoMdCloseCircle } from "react-icons/io";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";
import {
  add_category,
  messageClear,
  get_category,
  update_category,
  delete_category,
} from "../../store/Reducers/categoryReducer";
import { useDispatch, useSelector } from "react-redux";
import Search from "../components/Search";

function Category() {
  const dispatch = useDispatch();
  const { loader, errorMessage, successMessage, categories } = useSelector(
    (state) => state.category
  );

  const [perPage, setPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [showOrder, setShowOrder] = useState(false);
  const [showImage, setShowImage] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [categoryId, setCategoryId] = useState(null);

  const [state, setState] = useState({
    category_name: "",
    image: "",
  });

  function handleImage(e) {
    let files = e.target.files;
    // Display the selected image
    if (files.length > 0) {
      let selectedImage = files[0];
      // Get the uploaded image URL
      setShowImage(URL.createObjectURL(selectedImage));
      setState({
        ...state,
        image: selectedImage,
      });
    }
  }

  function addOrUpdateCategory(e) {
    e.preventDefault();
    // console.log(state);
    if (isEdit) {
      dispatch(update_category({ categoryId: categoryId, ...state }));
    } else {
      dispatch(add_category(state));
    }
  }

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
      // Reset the name and image
      setState({
        category_name: "",
        image: "",
      });
      setShowImage("");
      setIsEdit(false);
      setCategoryId(null);
    }
  }, [errorMessage, successMessage]);

  useEffect(() => {
    const obj = {
      perPage: parseInt(perPage),
      page: parseInt(currentPage),
      searchValue,
    };
    dispatch(get_category(obj));
  }, [searchValue, currentPage, perPage]);

  // Edit Button
  function categoryEdit(category) {
    setState({
      category_name: category.category_name,
      image: category.image,
    });
    setShowImage(category.image);
    setCategoryId(category._id);
    setIsEdit(true);
    setShowOrder(true);
  }

  // Delete Button
  function categoryDelete(categoryId) {
    if (window.confirm("Are you sure you want to delete?")) {
      dispatch(delete_category(categoryId));
    }
  }

  return (
    <div className="px-2 lg:px-7 pt-5">
      {/* Hidden "Add Category" section - To be visible on smaller screen sizes */}
      <div className="flex lg:hidden justify-between items-center mb-5 p-4 bg-[#6a5fdf] rounded-md">
        <h1 className="text-[#d0d2d6] font-semibold text-lg">Category</h1>
        <button
          onClick={() => setShowOrder(true)}
          className="bg-red-500 shadow-lg hover:shadow-red-500/40 px-4 py-2 cursor-pointer text-white rounded-sm text-sm">
          Add
        </button>
      </div>

      {/* Existing Categories */}
      <div className="flex flex-wrap w-full">
        <div className="w-full lg:w-7/12 lg:pr-2">
          <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
            <Search
              placeholder="Search Categories"
              setPerPage={setPerPage}
              setSearchValue={setSearchValue}
              searchValue={searchValue}
            />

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
                  {categories.map((data, index) => (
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
                          src={data.image}
                        />
                      </td>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        {data.category_name}
                      </td>
                      <td
                        scope="row"
                        className="py-1 px-4 font-medium whitespace-nowrap">
                        <div className="flex justify-start items-center gap-4">
                          <Link
                            onClick={() => categoryEdit(data)}
                            className="p-[6px] bg-yellow-500 rounded hover:shadow-lg hover:shadow-yellow-500/50">
                            <RiEditBoxLine />
                          </Link>

                          <Link
                            onClick={() => categoryDelete(data._id)}
                            className="p-[6px] bg-red-500 rounded hover:shadow-lg hover:shadow-red-500/50">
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
        <div
          className={`w-[320px] lg:w-5/12 translate-x-0 lg:relative lg:right-0 fixed ${
            showOrder ? "right-0" : "-right-[340px]"
          } z-50 top-0 transition-all duration-500
        }`}>
          <div className="w-full pl-5">
            <div className="bg-[#6a5fdf] h-screen lg:h-auto px-3 py-2 lg:rounded-md text-[#d0d2d6]">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-[#d0d2d6] font-semibold text-xl mb-3 mt-2 w-full text-center">
                  {isEdit ? "Edit Category" : "Add Category"}
                </h1>

                <div
                  onClick={() => setShowOrder(false)}
                  className="block lg:hidden">
                  <IoMdCloseCircle />
                </div>
              </div>
              {/* <form onSubmit={isEdit ? categoryEdit : addCategory}> */}
              <form onSubmit={addOrUpdateCategory}>
                <div className="flex flex-col w-full gap-1 mt-2 mb-0">
                  <label
                    className="px-2"
                    htmlFor="category_name">
                    Category Name
                  </label>
                  <input
                    value={state.category_name}
                    onChange={(event) =>
                      setState({ ...state, category_name: event.target.value })
                    }
                    className="p-2 mt-1 focus:border-indigo-500 focus:bg-white outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-black"
                    type="text"
                    id="category_name"
                    name="category_name"
                    placeholder="Category Name"
                  />
                </div>

                <div>
                  <label
                    className="flex my-3 justify-center items-center flex-col h-[227px] cursor-pointer border border-dashed hover:border-indigo-400 w-full border-[#d0d2d6] rounded"
                    htmlFor="image">
                    {showImage ? (
                      <img
                        className="w-full h-full rounded-md"
                        src={showImage}
                      />
                    ) : (
                      <>
                        <span>
                          <FaImage />
                        </span>
                        <span>Select Category Image</span>
                      </>
                    )}
                  </label>
                  <input
                    onChange={handleImage}
                    className="hidden"
                    type="file"
                    name="image"
                    id="image"
                  />

                  <div>
                    <button
                      disabled={loader ? true : false}
                      className="bg-red-500 w-full hover:shadow-red-500/40 hover:shadow-lg text-white rounded-md px-7 py-2 mb-1">
                      {loader ? (
                        <PropagateLoader
                          cssOverride={overrideStyle}
                          color="#fff"
                        />
                      ) : isEdit ? (
                        "Update Category"
                      ) : (
                        "Add Category"
                      )}
                    </button>
                  </div>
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
