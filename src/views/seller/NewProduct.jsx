import { useEffect, useState } from "react";
import { IoMdImages, IoMdCloseCircle } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { get_category } from "../../store/Reducers/categoryReducer";
import { add_product, messageClear } from "../../store/Reducers/productReducer";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";

function NewProduct() {
  // Sample Categories
  // const categories = [
  //   {
  //     id: 1,
  //     name: "Electronics",
  //   },
  //   {
  //     id: 2,
  //     name: "Sports",
  //   },
  //   {
  //     id: 3,
  //     name: "Clothing",
  //   },
  //   {
  //     id: 4,
  //     name: "Furniture",
  //   },
  //   {
  //     id: 5,
  //     name: "Household",
  //   },
  //   {
  //     id: 6,
  //     name: "Kitchen",
  //   },
  //   {
  //     id: 7,
  //     name: "Vehicle",
  //   },
  //   {
  //     id: 8,
  //     name: "Accessories",
  //   },
  //   {
  //     id: 9,
  //     name: "AudioVisual",
  //   },
  //   {
  //     id: 10,
  //     name: "Bathroom",
  //   },
  // ];

  const dispatch = useDispatch();

  const { categories } = useSelector((state) => state.category);
  const { loader, errorMessage, successMessage } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    dispatch(
      get_category({
        searchValue: "",
        perPage: "",
        page: "",
      })
    );
  }, [dispatch]);

  const [showCategory, setShowCategory] = useState(false);
  const [Category, setCategory] = useState("");
  const [allCategories, setAllCategories] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const [state, setState] = useState({
    product_name: "",
    description: "",
    discount: "",
    price: "",
    brand: "",
    stock: "",
  });

  function handleInput(e) {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  }

  // Search Categories
  function categorySearch(e) {
    const value = e.target.value;
    setSearchValue(value);
    if (value) {
      // Filter the categories based on the entered search value
      let srcValue = allCategories.filter(
        (item) =>
          item.category_name.toLowerCase().indexOf(value.toLowerCase()) > -1
      );
      console.log(srcValue);
      setAllCategories(srcValue);
    } else {
      // If the search value is empty, return all categories
      setAllCategories(categories);
    }
  }

  // Save images into the state
  const [images, setImages] = useState([]);
  const [showImage, setShowImage] = useState([]);

  // Handle multiple images
  function handleImage(e) {
    // e.target.files returns a FileList {0: File, 1: File, 2: File, length: 3}
    // consisting of a list of the selected files, and the length (number of files)
    // console.log(e.target.files);
    const files = e.target.files;
    const length = files.length;

    if (length > 0) {
      // If there are images, store the data in the images state
      setImages([...images, ...files]);
      let imageUrl = [];

      for (let i = 0; i < length; i++) {
        imageUrl.push({ url: URL.createObjectURL(files[i]) });
      }

      setShowImage([...showImage, ...imageUrl]);
    }
  }
  // console.log(images);
  // console.log(showImage);

  // Change already selected image(s)
  function changeImage(img, index) {
    if (img) {
      let tempUrl = showImage;
      let tempImages = images;

      tempImages[index] = img;
      tempUrl[index] = { url: URL.createObjectURL(img) };

      setShowImage([...tempUrl]);
      setImages([...tempImages]);
    }
  }

  // Remove already selected image
  function removeImage(i) {
    const filterImage = images.filter((img, index) => index !== i);
    const filterImageUrl = showImage.filter((img, index) => index !== i);

    setImages(filterImage);
    setShowImage(filterImageUrl);
  }

  // Create new product
  function addProduct(e) {
    e.preventDefault();
    // console.log(state);
    const formData = new FormData();
    formData.append("product_name", state.product_name);
    formData.append("description", state.description);
    formData.append("discount", state.discount);
    formData.append("price", state.price);
    formData.append("brand", state.brand);
    formData.append("stock", state.stock);
    formData.append("seller_name", "Darware Systems");
    formData.append("category", Category);
    for (let i = 0; i < images.length; i++) {
      formData.append("images", images[i]);
    }

    dispatch(add_product(formData));
  }

  // Display the response message on the dash, and if successful,
  // clear the form fields
  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
      // Reset the form fields
      setShowImage([]);
      setState({
        product_name: "",
        description: "",
        discount: "",
        price: "",
        brand: "",
        stock: "",
      });
      setImages([]);
      setCategory("");
    }
  }, [dispatch, errorMessage, successMessage]);

  // Retrieve categories from backend
  useEffect(() => {
    setAllCategories(categories);
    // console.log(categories);
  }, [categories]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <div className="flex justify-between items-center pb-4">
          <h1 className="text-[#d0d2d6] text-xl font-semibold">
            Add New Product
          </h1>
          <Link
            to="/seller/dashboard/products"
            className="bg-blue-500 hover:shadow-blue-500/50 hover:shadow-lg text-white rounded-md px-7 py-2 my-2">
            All Products
          </Link>
        </div>

        <div>
          <form onSubmit={addProduct}>
            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              <div className="flex flex-col w-full gap-1">
                <label htmlFor="product_name">Product Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.product_name}
                  type="text"
                  name="product_name"
                  id="product_name"
                  placeholder="Product Name"
                />
              </div>

              <div className="flex flex-col w-full gap-1">
                <label htmlFor="brand">Brand Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.brand}
                  type="text"
                  name="brand"
                  id="brand"
                  placeholder="Brand Name"
                />
              </div>
            </div>

            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              {/* Categories will only be added by the admin. 
              This section will include a select form, a search bar, and the available category options */}

              <div className="flex flex-col w-full gap-1 relative">
                <label htmlFor="category">Product Category</label>
                <input
                  readOnly
                  onClick={() => setShowCategory(!showCategory)}
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={Category}
                  type="text"
                  id="category"
                  placeholder="---Select Category---"
                />

                {/* Search Categories functionality */}
                <div
                  className={`absolute top-[101%] bg-[#475569] w-full transition-all ${
                    showCategory ? "scale-100" : "scale-0"
                  }`}>
                  <div className="w-full px-4 py-2 fixed">
                    <input
                      id="search"
                      value={searchValue}
                      onChange={categorySearch}
                      className="px-3 py-1 w-full focus:border-indigo-500 outline-none bg-transparent border border-slate-700 rounded-md text-[#d0d2d6] overflow-hidden"
                      type="text"
                      placeholder="Search Categories"
                    />
                  </div>
                  <div className="pt-14">
                    <div className="flex justify-start items-start flex-col h-[200px] overflow-x-auto">
                      {allCategories.map((category, index) => (
                        <span
                          className={`px-4 py-2 w-full hover:bg-indigo-500 hover:text-white hover:shadow-lg cursor-pointer ${
                            Category === category.category_name &&
                            "bg-indigo-500"
                          }`}
                          key={index}
                          onClick={() => {
                            setShowCategory(false);
                            setCategory(category.category_name);
                            setSearchValue("");
                            setAllCategories(categories);
                          }}>
                          {category.category_name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full gap-1">
                <label htmlFor="stock">Current Stock</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.stock}
                  type="text"
                  name="stock"
                  id="stock"
                  placeholder="Current Stock"
                />
              </div>
            </div>

            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              <div className="flex flex-col w-full gap-1">
                <label htmlFor="price">Price</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.price}
                  type="number"
                  name="price"
                  id="price"
                  placeholder="Price in KES"
                />
              </div>

              <div className="flex flex-col w-full gap-1">
                <label htmlFor="discount">Discount</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.discount}
                  type="number"
                  name="discount"
                  id="discount"
                  placeholder="Set a Discount by %"
                />
              </div>
            </div>

            <div className="flex flex-col w-full gap-2 text-[#d0d2d6] mb-4 ">
              <label htmlFor="description">Description</label>
              <textarea
                className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                onChange={handleInput}
                value={state.description}
                name="description"
                id="description"
                placeholder="Product Description"
                cols="6"
                rows="4"></textarea>
            </div>

            <div className="grid lg:grid-cols-4 grid-cols-1 md:grid-cols-3 sm:grid-cols-2 sm:gap-4 md:gap-4 gap-3 w-full text-[#d0d2d6] mb-4">
              {showImage.map((img, index) => (
                <div
                  key={index}
                  className="h-[180px] relative">
                  <label htmlFor={index}>
                    <img
                      className="w-full h-full rounded-sm cursor-grab"
                      src={img.url}
                    />
                  </label>
                  <input
                    onChange={(e) => changeImage(e.target.files[0], index)}
                    type="file"
                    id={index}
                    className="hidden"
                  />
                  <span
                    onClick={() => removeImage(index)}
                    className="p-2 z-10 cursor-pointer bg-slate-700 hover:shadow-lg hover:shadow-slate-400/50 text-white absolute top-1 right-1 rounded-full">
                    <IoMdCloseCircle />
                  </span>
                </div>
              ))}
              <label
                className="flex justify-center items-center flex-col h-[180px] cursor-pointer border border-dashed hover:border-red-500 w-full text-[#d0d2d6] rounded-md"
                htmlFor="image">
                <span>
                  <IoMdImages />
                </span>
                <span>Add Product Image(s)</span>
              </label>
              <input
                className="hidden"
                onChange={handleImage}
                multiple
                type="file"
                id="image"
              />
            </div>

            <div className="flex">
              <button
                disabled={loader ? true : false}
                className="bg-red-500 w-[300px] hover:shadow-red-500/40 hover:shadow-md text-white rounded-md px-7 py-2 mb-1">
                {loader ? (
                  <PropagateLoader
                    cssOverride={overrideStyle}
                    color="#fff"
                  />
                ) : (
                  "Add Product"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NewProduct;
