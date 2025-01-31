import { useState } from "react";
import { Link } from "react-router-dom";

function NewProduct() {
  // Sample Categories
  const categories = [
    {
      id: 1,
      name: "Electronics",
    },
    {
      id: 2,
      name: "Sports",
    },
    {
      id: 3,
      name: "Clothing",
    },
    {
      id: 4,
      name: "Furniture",
    },
    {
      id: 5,
      name: "Household",
    },
    {
      id: 6,
      name: "Kitchen",
    },
    {
      id: 7,
      name: "Vehicle",
    },
    {
      id: 8,
      name: "Accessories",
    },
    {
      id: 9,
      name: "AudioVisual",
    },
    {
      id: 10,
      name: "Bathroom",
    },
  ];

  const [showCategory, setShowCategory] = useState(false);
  const [Category, setCategory] = useState("");
  const [allCategories, setAllCategories] = useState(categories);
  const [searchValue, setSearchValue] = useState("");

  const [state, setState] = useState({
    name: "",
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

  // Search Category
  function categorySearch(e) {
    const value = e.target.value;
    setSearchValue(value);
    if (value === "") {
      // If the search value is empty, return all categories
      setAllCategories(categories);
    } else {
      // Filter the categories based on the entered search value
      const filteredCategories = allCategories.filter(
        (item) => item.name.toLowerCase().indexOf(value.toLowerCase()) > -1
      );
      setAllCategories(filteredCategories);
    }
  }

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
          <form>
            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              <div className="flex flex-col w-full gap-1">
                <label htmlFor="name">Product Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.name}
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
                            setCategory(category.name);
                            setSearchValue("");
                            setAllCategories(categories);
                          }}>
                          {category.name}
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

            <div className="flex flex-col w-full gap-2 text-[#d0d2d6] mb-3 ">
              <label htmlFor="description">Description</label>
              <textarea
                className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                onChange={handleInput}
                value={state.description}
                name="description"
                id="description"
                placeholder="Product Description"
                cols="8"
                rows="4"></textarea>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NewProduct;
