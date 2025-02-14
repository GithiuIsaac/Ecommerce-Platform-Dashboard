import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { IoMdImages, IoMdCloseCircle } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import { get_category } from "../../store/Reducers/categoryReducer";
import {
  get_product,
  messageClear,
  update_product,
} from "../../store/Reducers/productReducer";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";

function EditProduct() {
  // useParams returns an object of key/value pairs of the dynamic params from the current URL
  // that were matched by the routes.
  // Child routes inherit all params from their parent routes.
  const { productId } = useParams();

  const dispatch = useDispatch();

  // Retrieve the categories from the category state store
  const { categories } = useSelector((state) => state.category);
  const { product, loader, errorMessage, successMessage } = useSelector(
    (state) => state.product
  );

  // Run the get_category function to retrieve the categories from the DB
  useEffect(() => {
    dispatch(
      get_category({
        searchValue: "",
        perPage: "",
        page: "",
      })
    );
  }, [dispatch]);

  // Retrieve the specific product and store it in the state store
  useEffect(() => {
    dispatch(get_product(productId));
  }, [dispatch, productId]);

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
      // console.log(allCategories);
    }
  }

  // Save images into the state
  const [images, setImages] = useState([]);
  const [showImage, setShowImage] = useState([]);

  // Change already selected image(s)
  // img - Current image
  // files - Newly selected image
  function changeImage(img, files) {
    if (files.length > 0) {
      console.log(img);
      console.log(files[0]);
    }
  }

  // Update the product
  function updateProduct(e) {
    e.preventDefault();
    console.log("Edit Product");
    const obj = {
      productId: productId,
      product_name: state.product_name,
      description: state.description,
      discount: state.discount,
      price: state.price,
      brand: state.brand,
      stock: state.stock,
    };

    dispatch(update_product(obj));
  }

  useEffect(() => {
    // The values on the edit product page should be pre-filled
    // setState assigns the product information
    setState({
      product_name: product.product_name || "",
      description: product.description || "",
      discount: product.discount || "",
      price: product.price || "",
      brand: product.brand || "",
      stock: product.stock || "",
    });

    // setCategory assigns the product category
    setCategory(product.category || "");

    // setShowImage assigns the product image(s)
    // product.images may be undefined when the component first renders,
    // before the product data is fetched
    setShowImage(product.images || []);
    // console.log(showImage);
  }, [product]);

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
      // There is no need to reset the form fields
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
          <h1 className="text-[#d0d2d6] text-xl font-semibold">Edit Product</h1>
          <Link
            to="/seller/dashboard/products"
            className="bg-blue-500 hover:shadow-blue-500/50 hover:shadow-lg text-white rounded-md px-7 py-2 my-2">
            All Products
          </Link>
        </div>

        <div>
          <form onSubmit={updateProduct}>
            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              <div className="flex flex-col w-full gap-1">
                <label htmlFor="name">Product Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.product_name}
                  type="text"
                  name="name"
                  id="name"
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
                            Category === category.name && "bg-indigo-500"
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
              {showImage &&
                showImage.map((img, index) => (
                  <div key={index}>
                    <label htmlFor={index}>
                      <img src={img} />
                    </label>
                    <input
                      type="file"
                      id={index}
                      className="hidden"
                      onChange={(e) => changeImage(img, e.target.files)}
                    />
                  </div>
                ))}
              {/* {showImage.map((img, index) => (
                <div key={index}>
                  <label htmlFor={index}>
                    <img src={img} />
                  </label>
                  <input
                    type="file"
                    id={index}
                    className="hidden"
                    onChange={(e) => changeImage(img, e.target.files)}
                  />
                </div>
              ))} */}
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
                  "Update Product"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditProduct;
